import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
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

export function getPostApiApiKeyKey() {
  return ['api', '/api/api-key', 'POST'] as const
}

export function usePostApiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['api-key']['post']>[0]
      options?: Parameters<(typeof client.api)['api-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['api-key']['post']>[0]
        options?: Parameters<(typeof client.api)['api-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['api-key']['post']>[0]
            options?: Parameters<(typeof client.api)['api-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiApiKeyKeyIdKey(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return ['api', '/api/api-key/{keyId}', params] as const
}

export function useGetApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApiKeyKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['api-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApiKeyKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['api-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiApiKeyKeyIdKey() {
  return ['api', '/api/api-key/{keyId}', 'PUT'] as const
}

export function usePutApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['api-key'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApiKeyKeyIdKey() {
  return ['api', '/api/api-key/{keyId}', 'POST'] as const
}

export function usePostApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['api-key'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiApiKeyKeyIdKey() {
  return ['api', '/api/api-key/{keyId}', 'DELETE'] as const
}

export function useDeleteApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['api-key'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiApiKeyKeyIdKey() {
  return ['api', '/api/api-key/{keyId}', 'PATCH'] as const
}

export function usePatchApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['api-key'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiApplicationKey(
  options?: Parameters<typeof client.api.application.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/application', keyArgs] as const
}

export function useGetApiApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.application.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.application.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.application.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.application.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiApplicationKey() {
  return ['api', '/api/application', 'POST'] as const
}

export function usePostApiApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.application.post>[0]
      options?: Parameters<typeof client.api.application.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.application.post>[0]
        options?: Parameters<typeof client.api.application.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.application.post>[0]
            options?: Parameters<typeof client.api.application.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplicationSearchKey() {
  return ['api', '/api/application/search', 'POST'] as const
}

export function usePostApiApplicationSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.application.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.application.search.post>[0]
      options?: Parameters<typeof client.api.application.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.application.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.application.search.post>[0]
        options?: Parameters<typeof client.api.application.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.application.search.post>[0]
            options?: Parameters<typeof client.api.application.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiApplicationApplicationIdKey(
  params: Parameters<typeof client.api.application>[0],
) {
  return ['api', '/api/application/{applicationId}', params] as const
}

export function useGetApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.application(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.application(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiApplicationApplicationIdKey() {
  return ['api', '/api/application/{applicationId}', 'PUT'] as const
}

export function usePutApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiApplicationApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.application>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplicationApplicationIdKey() {
  return ['api', '/api/application/{applicationId}', 'POST'] as const
}

export function usePostApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.application>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiApplicationApplicationIdKey() {
  return ['api', '/api/application/{applicationId}', 'DELETE'] as const
}

export function useDeleteApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiApplicationApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiApplicationApplicationIdKey() {
  return ['api', '/api/application/{applicationId}', 'PATCH'] as const
}

export function usePatchApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiApplicationApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.application>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.application(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiApplicationApplicationIdOauthConfigurationKey(
  params: Parameters<typeof client.api.application>[0],
) {
  return ['api', '/api/application/{applicationId}/oauth-configuration', params] as const
}

export function useGetApiApplicationApplicationIdOauthConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.application>['oauth-configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdOauthConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .application(params)
          ['oauth-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApplicationApplicationIdOauthConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.application>['oauth-configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdOauthConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .application(params)
          ['oauth-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiApplicationApplicationIdRoleKey() {
  return ['api', '/api/application/{applicationId}/role', 'POST'] as const
}

export function usePostApiApplicationApplicationIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['role']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['role']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationApplicationIdRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['role']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['role']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.application>['role']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['role']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .role.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiApplicationApplicationIdRoleRoleIdKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'PUT'] as const
}

export function usePutApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiApplicationApplicationIdRoleRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['put']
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
              ReturnType<ReturnType<typeof client.api.application>['role']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['role']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .role(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplicationApplicationIdRoleRoleIdKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'POST'] as const
}

export function usePostApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationApplicationIdRoleRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['post']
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
              ReturnType<ReturnType<typeof client.api.application>['role']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['role']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .role(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiApplicationApplicationIdRoleRoleIdKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'DELETE'] as const
}

export function useDeleteApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiApplicationApplicationIdRoleRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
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
              ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .role(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiApplicationApplicationIdRoleRoleIdKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'PATCH'] as const
}

export function usePatchApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiApplicationApplicationIdRoleRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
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
              ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .role(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplicationApplicationIdScopeKey() {
  return ['api', '/api/application/{applicationId}/scope', 'POST'] as const
}

export function usePostApiApplicationApplicationIdScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationApplicationIdScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .scope.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiApplicationApplicationIdScopeScopeIdKey(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', params, params2] as const
}

export function useGetApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdScopeScopeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiApplicationApplicationIdScopeScopeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiApplicationApplicationIdScopeScopeIdKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'PUT'] as const
}

export function usePutApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiApplicationApplicationIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['put']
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
              ReturnType<ReturnType<typeof client.api.application>['scope']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['scope']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplicationApplicationIdScopeScopeIdKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'POST'] as const
}

export function usePostApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplicationApplicationIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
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
              ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiApplicationApplicationIdScopeScopeIdKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'DELETE'] as const
}

export function useDeleteApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiApplicationApplicationIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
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
              ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiApplicationApplicationIdScopeScopeIdKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'PATCH'] as const
}

export function usePatchApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiApplicationApplicationIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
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
              ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .application(params)
          .scope(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCimdDomainKey() {
  return ['api', '/api/cimd/domain'] as const
}

export function useGetApiCimdDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.cimd.domain.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCimdDomainKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.domain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCimdDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.cimd.domain.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCimdDomainKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.domain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCimdDomainKey() {
  return ['api', '/api/cimd/domain', 'POST'] as const
}

export function usePostApiCimdDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.cimd.domain.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.cimd.domain.post>[0]
      options?: Parameters<typeof client.api.cimd.domain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.cimd.domain.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.cimd.domain.post>[0]
        options?: Parameters<typeof client.api.cimd.domain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.cimd.domain.post>[0]
            options?: Parameters<typeof client.api.cimd.domain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCimdDomainSearchKey() {
  return ['api', '/api/cimd/domain/search', 'POST'] as const
}

export function usePostApiCimdDomainSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.cimd.domain.search.post>[0]
      options?: Parameters<typeof client.api.cimd.domain.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdDomainSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.cimd.domain.search.post>[0]
        options?: Parameters<typeof client.api.cimd.domain.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.cimd.domain.search.post>[0]
            options?: Parameters<typeof client.api.cimd.domain.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCimdDomainDomainIdKey(
  params: Parameters<typeof client.api.cimd.domain>[0],
) {
  return ['api', '/api/cimd/domain/{domainId}', params] as const
}

export function useGetApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cimd.domain>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdDomainDomainIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.domain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cimd.domain>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdDomainDomainIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.domain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCimdDomainDomainIdKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'PUT'] as const
}

export function usePutApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCimdDomainDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCimdDomainDomainIdKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'POST'] as const
}

export function usePostApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdDomainDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCimdDomainDomainIdKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'DELETE'] as const
}

export function useDeleteApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCimdDomainDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCimdDomainDomainIdKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'PATCH'] as const
}

export function usePatchApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCimdDomainDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.domain(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCimdDomainDomainIdScopeKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope', 'POST'] as const
}

export function usePostApiCimdDomainDomainIdScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdDomainDomainIdScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCimdDomainDomainIdScopeScopeIdKey(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', params, params2] as const
}

export function useGetApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdDomainDomainIdScopeScopeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdDomainDomainIdScopeScopeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCimdDomainDomainIdScopeScopeIdKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'PUT'] as const
}

export function usePutApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCimdDomainDomainIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']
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
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCimdDomainDomainIdScopeScopeIdKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'POST'] as const
}

export function usePostApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdDomainDomainIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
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
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCimdDomainDomainIdScopeScopeIdKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'DELETE'] as const
}

export function useDeleteApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCimdDomainDomainIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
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
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCimdDomainDomainIdScopeScopeIdKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'PATCH'] as const
}

export function usePatchApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCimdDomainDomainIdScopeScopeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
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
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .domain(params)
          .scope(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCimdRegistrationSearchKey() {
  return ['api', '/api/cimd/registration/search', 'POST'] as const
}

export function usePostApiCimdRegistrationSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.cimd.registration.search.post>[0]
      options?: Parameters<typeof client.api.cimd.registration.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCimdRegistrationSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.cimd.registration.search.post>[0]
        options?: Parameters<typeof client.api.cimd.registration.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.cimd.registration.search.post>[0]
            options?: Parameters<typeof client.api.cimd.registration.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd.registration.search.post(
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

export function getGetApiCimdRegistrationRegistrationIdKey(
  params: Parameters<typeof client.api.cimd.registration>[0],
) {
  return ['api', '/api/cimd/registration/{registrationId}', params] as const
}

export function useGetApiCimdRegistrationRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cimd.registration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdRegistrationRegistrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.registration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCimdRegistrationRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cimd.registration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCimdRegistrationRegistrationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cimd.registration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCimdRegistrationRegistrationIdKey() {
  return ['api', '/api/cimd/registration/{registrationId}', 'DELETE'] as const
}

export function useDeleteApiCimdRegistrationRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCimdRegistrationRegistrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.cimd
          .registration(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConnectorKey() {
  return ['api', '/api/connector'] as const
}

export function useGetApiConnector<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connector.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiConnectorKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConnector<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connector.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiConnectorKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiConnectorKey() {
  return ['api', '/api/connector', 'POST'] as const
}

export function usePostApiConnector<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.connector.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.connector.post>[0]
      options?: Parameters<typeof client.api.connector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.connector.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.connector.post>[0]
        options?: Parameters<typeof client.api.connector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.connector.post>[0]
            options?: Parameters<typeof client.api.connector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConnectorConnectorIdKey(
  params: Parameters<typeof client.api.connector>[0],
) {
  return ['api', '/api/connector/{connectorId}', params] as const
}

export function useGetApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.connector>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectorConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connector(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.connector>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectorConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connector(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiConnectorConnectorIdKey() {
  return ['api', '/api/connector/{connectorId}', 'PUT'] as const
}

export function usePutApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiConnectorConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.connector>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.connector>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connector(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiConnectorConnectorIdKey() {
  return ['api', '/api/connector/{connectorId}', 'POST'] as const
}

export function usePostApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConnectorConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.connector>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.connector>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connector(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiConnectorConnectorIdKey() {
  return ['api', '/api/connector/{connectorId}', 'DELETE'] as const
}

export function useDeleteApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.connector>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiConnectorConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.connector>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.connector>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.connector>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connector(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiConnectorConnectorIdKey() {
  return ['api', '/api/connector/{connectorId}', 'PATCH'] as const
}

export function usePatchApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiConnectorConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connector>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.connector>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.connector>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.connector>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connector(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConsentKey() {
  return ['api', '/api/consent'] as const
}

export function useGetApiConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiConsentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiConsentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiConsentKey() {
  return ['api', '/api/consent', 'POST'] as const
}

export function usePostApiConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.consent.post>[0]
      options?: Parameters<typeof client.api.consent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.consent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.consent.post>[0]
        options?: Parameters<typeof client.api.consent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.consent.post>[0]
            options?: Parameters<typeof client.api.consent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConsentSearchKey(
  options?: Parameters<typeof client.api.consent.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent/search', keyArgs] as const
}

export function useGetApiConsentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.consent.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConsentSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConsentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.consent.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConsentSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiConsentSearchKey() {
  return ['api', '/api/consent/search', 'POST'] as const
}

export function usePostApiConsentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.consent.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.consent.search.post>[0]
      options?: Parameters<typeof client.api.consent.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConsentSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.consent.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.consent.search.post>[0]
        options?: Parameters<typeof client.api.consent.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.consent.search.post>[0]
            options?: Parameters<typeof client.api.consent.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConsentConsentIdKey(params: Parameters<typeof client.api.consent>[0]) {
  return ['api', '/api/consent/{consentId}', params] as const
}

export function useGetApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.consent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConsentConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.consent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConsentConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.consent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiConsentConsentIdKey() {
  return ['api', '/api/consent/{consentId}', 'PUT'] as const
}

export function usePutApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiConsentConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.consent>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiConsentConsentIdKey() {
  return ['api', '/api/consent/{consentId}', 'POST'] as const
}

export function usePostApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConsentConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.consent>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiConsentConsentIdKey() {
  return ['api', '/api/consent/{consentId}', 'DELETE'] as const
}

export function useDeleteApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.consent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiConsentConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.consent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.consent>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiConsentConsentIdKey() {
  return ['api', '/api/consent/{consentId}', 'PATCH'] as const
}

export function usePatchApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiConsentConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.consent>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.consent>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.consent>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.consent(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailSendEmailTemplateIdKey() {
  return ['api', '/api/email/send/{emailTemplateId}', 'POST'] as const
}

export function usePostApiEmailSendEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.send>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.send>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.send>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailSendEmailTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.send>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.send>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.email.send>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.email.send>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.send(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEmailTemplateKey() {
  return ['api', '/api/email/template'] as const
}

export function useGetApiEmailTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.email.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEmailTemplateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.email.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEmailTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.email.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEmailTemplateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.email.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEmailTemplateKey() {
  return ['api', '/api/email/template', 'POST'] as const
}

export function usePostApiEmailTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.email.template.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.email.template.post>[0]
      options?: Parameters<typeof client.api.email.template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.email.template.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.email.template.post>[0]
        options?: Parameters<typeof client.api.email.template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.email.template.post>[0]
            options?: Parameters<typeof client.api.email.template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailTemplatePreviewKey() {
  return ['api', '/api/email/template/preview', 'POST'] as const
}

export function usePostApiEmailTemplatePreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.preview.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.email.template.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.email.template.preview.post>[0]
      options?: Parameters<typeof client.api.email.template.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailTemplatePreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.email.template.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.email.template.preview.post>[0]
        options?: Parameters<typeof client.api.email.template.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.email.template.preview.post>[0]
            options?: Parameters<typeof client.api.email.template.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailTemplateSearchKey() {
  return ['api', '/api/email/template/search', 'POST'] as const
}

export function usePostApiEmailTemplateSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.email.template.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.email.template.search.post>[0]
      options?: Parameters<typeof client.api.email.template.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailTemplateSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.email.template.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.email.template.search.post>[0]
        options?: Parameters<typeof client.api.email.template.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.email.template.search.post>[0]
            options?: Parameters<typeof client.api.email.template.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEmailTemplateEmailTemplateIdKey(
  params: Parameters<typeof client.api.email.template>[0],
) {
  return ['api', '/api/email/template/{emailTemplateId}', params] as const
}

export function useGetApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.email.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmailTemplateEmailTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.email.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.email.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmailTemplateEmailTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.email.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiEmailTemplateEmailTemplateIdKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'PUT'] as const
}

export function usePutApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiEmailTemplateEmailTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.email.template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.email.template>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailTemplateEmailTemplateIdKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'POST'] as const
}

export function usePostApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailTemplateEmailTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.email.template>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.email.template>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEmailTemplateEmailTemplateIdKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'DELETE'] as const
}

export function useDeleteApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEmailTemplateEmailTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email
          .template(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEmailTemplateEmailTemplateIdKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'PATCH'] as const
}

export function usePatchApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEmailTemplateEmailTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.email.template>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.email.template>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.email.template>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.email.template>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.email.template(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntityKey() {
  return ['api', '/api/entity', 'POST'] as const
}

export function usePostApiEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.entity.post>[0]
      options?: Parameters<typeof client.api.entity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.entity.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.entity.post>[0]
        options?: Parameters<typeof client.api.entity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.entity.post>[0]
            options?: Parameters<typeof client.api.entity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityGrantSearchKey(
  options?: Parameters<typeof client.api.entity.grant.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/grant/search', keyArgs] as const
}

export function useGetApiEntityGrantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.grant.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityGrantSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.grant.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityGrantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.grant.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityGrantSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.grant.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEntityGrantSearchKey() {
  return ['api', '/api/entity/grant/search', 'POST'] as const
}

export function usePostApiEntityGrantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.grant.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.entity.grant.search.post>[0]
      options?: Parameters<typeof client.api.entity.grant.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityGrantSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.grant.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.entity.grant.search.post>[0]
        options?: Parameters<typeof client.api.entity.grant.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.entity.grant.search.post>[0]
            options?: Parameters<typeof client.api.entity.grant.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.grant.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntitySearchKey(
  options?: Parameters<typeof client.api.entity.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/search', keyArgs] as const
}

export function useGetApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntitySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntitySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiEntitySearchKey() {
  return ['api', '/api/entity/search', 'PUT'] as const
}

export function usePutApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.entity.search.put>[0]
      options?: Parameters<typeof client.api.entity.search.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiEntitySearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.entity.search.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.entity.search.put>[0]
        options?: Parameters<typeof client.api.entity.search.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.entity.search.put>[0]
            options?: Parameters<typeof client.api.entity.search.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.search.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntitySearchKey() {
  return ['api', '/api/entity/search', 'POST'] as const
}

export function usePostApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.entity.search.post>[0]
      options?: Parameters<typeof client.api.entity.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntitySearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.entity.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.entity.search.post>[0]
        options?: Parameters<typeof client.api.entity.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.entity.search.post>[0]
            options?: Parameters<typeof client.api.entity.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityTypeKey() {
  return ['api', '/api/entity/type'] as const
}

export function useGetApiEntityType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.type.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEntityTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.type.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEntityTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEntityTypeKey() {
  return ['api', '/api/entity/type', 'POST'] as const
}

export function usePostApiEntityType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.entity.type.post>[0]
      options?: Parameters<typeof client.api.entity.type.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.entity.type.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.entity.type.post>[0]
        options?: Parameters<typeof client.api.entity.type.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.entity.type.post>[0]
            options?: Parameters<typeof client.api.entity.type.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityTypeSearchKey(
  options?: Parameters<typeof client.api.entity.type.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/type/search', keyArgs] as const
}

export function useGetApiEntityTypeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.type.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityTypeSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityTypeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.entity.type.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityTypeSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEntityTypeSearchKey() {
  return ['api', '/api/entity/type/search', 'POST'] as const
}

export function usePostApiEntityTypeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.type.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.entity.type.search.post>[0]
      options?: Parameters<typeof client.api.entity.type.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityTypeSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.entity.type.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.entity.type.search.post>[0]
        options?: Parameters<typeof client.api.entity.type.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.entity.type.search.post>[0]
            options?: Parameters<typeof client.api.entity.type.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityTypeEntityTypeIdKey(
  params: Parameters<typeof client.api.entity.type>[0],
) {
  return ['api', '/api/entity/type/{entityTypeId}', params] as const
}

export function useGetApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity.type>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityTypeEntityTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity.type>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityTypeEntityTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity.type(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiEntityTypeEntityTypeIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'PUT'] as const
}

export function usePutApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiEntityTypeEntityTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity.type>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity.type>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntityTypeEntityTypeIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'POST'] as const
}

export function usePostApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityTypeEntityTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity.type>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity.type>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEntityTypeEntityTypeIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'DELETE'] as const
}

export function useDeleteApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEntityTypeEntityTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEntityTypeEntityTypeIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'PATCH'] as const
}

export function usePatchApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEntityTypeEntityTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity.type(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntityTypeEntityTypeIdPermissionKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission', 'POST'] as const
}

export function usePostApiEntityTypeEntityTypeIdPermission<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityTypeEntityTypeIdPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity
          .type(params)
          .permission.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiEntityTypeEntityTypeIdPermissionPermissionIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'PUT'] as const
}

export function usePutApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiEntityTypeEntityTypeIdPermissionPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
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
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity
          .type(params)
          .permission(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntityTypeEntityTypeIdPermissionPermissionIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'POST'] as const
}

export function usePostApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityTypeEntityTypeIdPermissionPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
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
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity
          .type(params)
          .permission(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'DELETE'] as const
}

export function useDeleteApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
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
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity
          .type(params)
          .permission(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'PATCH'] as const
}

export function usePatchApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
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
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity
          .type(params)
          .permission(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityEntityIdKey(params: Parameters<typeof client.api.entity>[0]) {
  return ['api', '/api/entity/{entityId}', params] as const
}

export function useGetApiEntityEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiEntityEntityIdKey() {
  return ['api', '/api/entity/{entityId}', 'PUT'] as const
}

export function usePutApiEntityEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiEntityEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEntityEntityIdKey() {
  return ['api', '/api/entity/{entityId}', 'POST'] as const
}

export function usePostApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEntityEntityIdKey() {
  return ['api', '/api/entity/{entityId}', 'DELETE'] as const
}

export function useDeleteApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEntityEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.entity>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEntityEntityIdKey() {
  return ['api', '/api/entity/{entityId}', 'PATCH'] as const
}

export function usePatchApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEntityEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEntityEntityIdGrantKey(
  params: Parameters<typeof client.api.entity>[0],
  options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/{entityId}/grant', params, keyArgs] as const
}

export function useGetApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityEntityIdGrantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity(params).grant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEntityEntityIdGrantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.entity(params).grant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEntityEntityIdGrantKey() {
  return ['api', '/api/entity/{entityId}/grant', 'POST'] as const
}

export function usePostApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEntityEntityIdGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).grant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEntityEntityIdGrantKey() {
  return ['api', '/api/entity/{entityId}/grant', 'DELETE'] as const
}

export function useDeleteApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEntityEntityIdGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.entity(params).grant.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFormKey() {
  return ['api', '/api/form'] as const
}

export function useGetApiForm<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.form.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFormKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiForm<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.form.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFormKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFormKey() {
  return ['api', '/api/form', 'POST'] as const
}

export function usePostApiForm<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.form.post>[0]
      options?: Parameters<typeof client.api.form.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.form.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.form.post>[0]
        options?: Parameters<typeof client.api.form.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.form.post>[0]
            options?: Parameters<typeof client.api.form.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFormFieldKey() {
  return ['api', '/api/form/field'] as const
}

export function useGetApiFormField<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.form.field.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFormFieldKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.field.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFormField<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.form.field.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFormFieldKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.field.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFormFieldKey() {
  return ['api', '/api/form/field', 'POST'] as const
}

export function usePostApiFormField<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.form.field.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.form.field.post>[0]
      options?: Parameters<typeof client.api.form.field.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFormFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.form.field.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.form.field.post>[0]
        options?: Parameters<typeof client.api.form.field.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.form.field.post>[0]
            options?: Parameters<typeof client.api.form.field.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.field.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFormFieldFieldIdKey(params: Parameters<typeof client.api.form.field>[0]) {
  return ['api', '/api/form/field/{fieldId}', params] as const
}

export function useGetApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.form.field>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFormFieldFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.field(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.form.field>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFormFieldFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form.field(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiFormFieldFieldIdKey() {
  return ['api', '/api/form/field/{fieldId}', 'PUT'] as const
}

export function usePutApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiFormFieldFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form.field>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.form.field>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.field(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFormFieldFieldIdKey() {
  return ['api', '/api/form/field/{fieldId}', 'POST'] as const
}

export function usePostApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFormFieldFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form.field>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.form.field>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.field(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiFormFieldFieldIdKey() {
  return ['api', '/api/form/field/{fieldId}', 'DELETE'] as const
}

export function useDeleteApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiFormFieldFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.field(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiFormFieldFieldIdKey() {
  return ['api', '/api/form/field/{fieldId}', 'PATCH'] as const
}

export function usePatchApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiFormFieldFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form.field>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.form.field>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form.field>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.form.field>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form.field(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFormFormIdKey(params: Parameters<typeof client.api.form>[0]) {
  return ['api', '/api/form/{formId}', params] as const
}

export function useGetApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.form>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFormFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.form>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFormFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.form(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiFormFormIdKey() {
  return ['api', '/api/form/{formId}', 'PUT'] as const
}

export function usePutApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiFormFormIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.form>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFormFormIdKey() {
  return ['api', '/api/form/{formId}', 'POST'] as const
}

export function usePostApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFormFormIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.form>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiFormFormIdKey() {
  return ['api', '/api/form/{formId}', 'DELETE'] as const
}

export function useDeleteApiFormFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.form>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiFormFormIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.form>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.form>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.form>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiFormFormIdKey() {
  return ['api', '/api/form/{formId}', 'PATCH'] as const
}

export function usePatchApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiFormFormIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.form>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.form>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.form>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.form>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.form(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupKey() {
  return ['api', '/api/group'] as const
}

export function useGetApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiGroupKey() {
  return ['api', '/api/group', 'POST'] as const
}

export function usePostApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.post>[0]
      options?: Parameters<typeof client.api.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.group.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.post>[0]
        options?: Parameters<typeof client.api.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.post>[0]
            options?: Parameters<typeof client.api.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiGroupMemberKey() {
  return ['api', '/api/group/member', 'PUT'] as const
}

export function usePutApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.member.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.member.put>[0]
      options?: Parameters<typeof client.api.group.member.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiGroupMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.group.member.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.member.put>[0]
        options?: Parameters<typeof client.api.group.member.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.member.put>[0]
            options?: Parameters<typeof client.api.group.member.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.member.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiGroupMemberKey() {
  return ['api', '/api/group/member', 'POST'] as const
}

export function usePostApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.member.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.member.post>[0]
      options?: Parameters<typeof client.api.group.member.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.group.member.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.member.post>[0]
        options?: Parameters<typeof client.api.group.member.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.member.post>[0]
            options?: Parameters<typeof client.api.group.member.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.member.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiGroupMemberKey() {
  return ['api', '/api/group/member', 'DELETE'] as const
}

export function useDeleteApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.member.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.member.delete>[0]
      options?: Parameters<typeof client.api.group.member.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiGroupMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.group.member.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.member.delete>[0]
        options?: Parameters<typeof client.api.group.member.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.member.delete>[0]
            options?: Parameters<typeof client.api.group.member.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.member.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiGroupMemberSearchKey() {
  return ['api', '/api/group/member/search', 'POST'] as const
}

export function usePostApiGroupMemberSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.group.member.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.member.search.post>[0]
      options?: Parameters<typeof client.api.group.member.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupMemberSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.group.member.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.member.search.post>[0]
        options?: Parameters<typeof client.api.group.member.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.member.search.post>[0]
            options?: Parameters<typeof client.api.group.member.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.member.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiGroupSearchKey() {
  return ['api', '/api/group/search', 'POST'] as const
}

export function usePostApiGroupSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.group.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.group.search.post>[0]
      options?: Parameters<typeof client.api.group.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.group.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.group.search.post>[0]
        options?: Parameters<typeof client.api.group.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.group.search.post>[0]
            options?: Parameters<typeof client.api.group.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupGroupIdKey(params: Parameters<typeof client.api.group>[0]) {
  return ['api', '/api/group/{groupId}', params] as const
}

export function useGetApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiGroupGroupIdKey() {
  return ['api', '/api/group/{groupId}', 'PUT'] as const
}

export function usePutApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiGroupGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.group>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.group>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiGroupGroupIdKey() {
  return ['api', '/api/group/{groupId}', 'POST'] as const
}

export function usePostApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.group>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.group>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiGroupGroupIdKey() {
  return ['api', '/api/group/{groupId}', 'DELETE'] as const
}

export function useDeleteApiGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiGroupGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.group>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.group>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiGroupGroupIdKey() {
  return ['api', '/api/group/{groupId}', 'PATCH'] as const
}

export function usePatchApiGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiGroupGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.group>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.group>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.group>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.group>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.group(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiHealthKey() {
  return ['api', '/api/health'] as const
}

export function useGetApiHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiIdentityProviderKey(
  options?: Parameters<(typeof client.api)['identity-provider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider', keyArgs] as const
}

export function useGetApiIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIdentityProviderKey() {
  return ['api', '/api/identity-provider', 'POST'] as const
}

export function usePostApiIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIdentityProviderLinkKey(
  options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/link', keyArgs] as const
}

export function useGetApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].link.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].link.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIdentityProviderLinkKey() {
  return ['api', '/api/identity-provider/link', 'POST'] as const
}

export function usePostApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['link']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['link']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['link']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['link']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['link']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['link']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].link.post(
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

export function getDeleteApiIdentityProviderLinkKey() {
  return ['api', '/api/identity-provider/link', 'DELETE'] as const
}

export function useDeleteApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiIdentityProviderLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].link.delete(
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

export function getGetApiIdentityProviderLinkPendingPendingLinkIdKey(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/link/pending/{pendingLinkId}', params, keyArgs] as const
}

export function useGetApiIdentityProviderLinkPendingPendingLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLinkPendingPendingLinkIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].link
          .pending(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderLinkPendingPendingLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLinkPendingPendingLinkIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].link
          .pending(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIdentityProviderLoginKey() {
  return ['api', '/api/identity-provider/login', 'POST'] as const
}

export function usePostApiIdentityProviderLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['login']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['login']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['login']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['login']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['login']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['login']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].login.post(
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

export function getGetApiIdentityProviderLookupKey(
  options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/lookup', keyArgs] as const
}

export function useGetApiIdentityProviderLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiIdentityProviderSearchKey(
  options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/search', keyArgs] as const
}

export function useGetApiIdentityProviderSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIdentityProviderSearchKey() {
  return ['api', '/api/identity-provider/search', 'POST'] as const
}

export function usePostApiIdentityProviderSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['search']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['search']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].search.post(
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

export function getPostApiIdentityProviderStartKey() {
  return ['api', '/api/identity-provider/start', 'POST'] as const
}

export function usePostApiIdentityProviderStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['start']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['start']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['start']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['start']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].start.post(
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

export function getGetApiIdentityProviderTestKey(
  options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/test', keyArgs] as const
}

export function useGetApiIdentityProviderTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'].test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIdentityProviderTestKey() {
  return ['api', '/api/identity-provider/test', 'POST'] as const
}

export function usePostApiIdentityProviderTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['identity-provider']['test']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['identity-provider']['test']['post']>[0]
        options?: Parameters<(typeof client.api)['identity-provider']['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['identity-provider']['test']['post']>[0]
            options?: Parameters<(typeof client.api)['identity-provider']['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'].test.post(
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

export function getGetApiIdentityProviderIdentityProviderIdKey(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
) {
  return ['api', '/api/identity-provider/{identityProviderId}', params] as const
}

export function useGetApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderIdentityProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentityProviderIdentityProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['identity-provider'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiIdentityProviderIdentityProviderIdKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'PUT'] as const
}

export function usePutApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiIdentityProviderIdentityProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'](params).put(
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

export function getPostApiIdentityProviderIdentityProviderIdKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'POST'] as const
}

export function usePostApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityProviderIdentityProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'](params).post(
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

export function getDeleteApiIdentityProviderIdentityProviderIdKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'DELETE'] as const
}

export function useDeleteApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiIdentityProviderIdentityProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'](params).delete(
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

export function getPatchApiIdentityProviderIdentityProviderIdKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'PATCH'] as const
}

export function usePatchApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiIdentityProviderIdentityProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['identity-provider'](params).patch(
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

export function getPostApiIdentityVerifyKey() {
  return ['api', '/api/identity/verify', 'POST'] as const
}

export function usePostApiIdentityVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.identity.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.identity.verify.post>[0]
      options?: Parameters<typeof client.api.identity.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.identity.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.identity.verify.post>[0]
        options?: Parameters<typeof client.api.identity.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.identity.verify.post>[0]
            options?: Parameters<typeof client.api.identity.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.identity.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiIdentityVerifyCompleteKey() {
  return ['api', '/api/identity/verify/complete', 'POST'] as const
}

export function usePostApiIdentityVerifyComplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.identity.verify.complete.post>[0]
      options?: Parameters<typeof client.api.identity.verify.complete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityVerifyCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.identity.verify.complete.post>[0]
        options?: Parameters<typeof client.api.identity.verify.complete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.identity.verify.complete.post>[0]
            options?: Parameters<typeof client.api.identity.verify.complete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.identity.verify.complete.post(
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

export function getPostApiIdentityVerifySendKey() {
  return ['api', '/api/identity/verify/send', 'POST'] as const
}

export function usePostApiIdentityVerifySend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.identity.verify.send.post>[0]
      options?: Parameters<typeof client.api.identity.verify.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityVerifySendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.identity.verify.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.identity.verify.send.post>[0]
        options?: Parameters<typeof client.api.identity.verify.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.identity.verify.send.post>[0]
            options?: Parameters<typeof client.api.identity.verify.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.identity.verify.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiIdentityVerifyStartKey() {
  return ['api', '/api/identity/verify/start', 'POST'] as const
}

export function usePostApiIdentityVerifyStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.start.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.identity.verify.start.post>[0]
      options?: Parameters<typeof client.api.identity.verify.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentityVerifyStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.identity.verify.start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.identity.verify.start.post>[0]
        options?: Parameters<typeof client.api.identity.verify.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.identity.verify.start.post>[0]
            options?: Parameters<typeof client.api.identity.verify.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.identity.verify.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIntegrationKey() {
  return ['api', '/api/integration'] as const
}

export function useGetApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.integration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiIntegrationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.integration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiIntegrationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiIntegrationKey() {
  return ['api', '/api/integration', 'PUT'] as const
}

export function usePutApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.integration.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.integration.put>[0]
      options?: Parameters<typeof client.api.integration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.integration.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.integration.put>[0]
        options?: Parameters<typeof client.api.integration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.integration.put>[0]
            options?: Parameters<typeof client.api.integration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.integration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiIntegrationKey() {
  return ['api', '/api/integration', 'PATCH'] as const
}

export function usePatchApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.integration.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.integration.patch>[0]
      options?: Parameters<typeof client.api.integration.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.integration.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.integration.patch>[0]
        options?: Parameters<typeof client.api.integration.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.integration.patch>[0]
            options?: Parameters<typeof client.api.integration.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.integration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiIpAclKey() {
  return ['api', '/api/ip-acl', 'POST'] as const
}

export function usePostApiIpAcl<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['ip-acl']['post']>[0]
      options?: Parameters<(typeof client.api)['ip-acl']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIpAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['ip-acl']['post']>[0]
        options?: Parameters<(typeof client.api)['ip-acl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['ip-acl']['post']>[0]
            options?: Parameters<(typeof client.api)['ip-acl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIpAclSearchKey(
  options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ip-acl/search', keyArgs] as const
}

export function useGetApiIpAclSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIpAclSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ip-acl'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIpAclSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIpAclSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ip-acl'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiIpAclSearchKey() {
  return ['api', '/api/ip-acl/search', 'POST'] as const
}

export function usePostApiIpAclSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['ip-acl']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['ip-acl']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIpAclSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['ip-acl']['search']['post']>[0]
        options?: Parameters<(typeof client.api)['ip-acl']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['ip-acl']['search']['post']>[0]
            options?: Parameters<(typeof client.api)['ip-acl']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'].search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiIpAclAccessControlListIdKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'PUT'] as const
}

export function usePutApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiIpAclAccessControlListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiIpAclAccessControlListIdKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'POST'] as const
}

export function usePostApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIpAclAccessControlListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiIpAclAccessControlListIdKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'PATCH'] as const
}

export function usePatchApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiIpAclAccessControlListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIpAclIpAccessControlListIdKey(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
) {
  return ['api', '/api/ip-acl/{ipAccessControlListId}', params] as const
}

export function useGetApiIpAclIpAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIpAclIpAccessControlListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ip-acl'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIpAclIpAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIpAclIpAccessControlListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ip-acl'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiIpAclIpAccessControlListIdKey() {
  return ['api', '/api/ip-acl/{ipAccessControlListId}', 'DELETE'] as const
}

export function useDeleteApiIpAclIpAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiIpAclIpAccessControlListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['ip-acl'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJwtIssueKey(options?: Parameters<typeof client.api.jwt.issue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/issue', keyArgs] as const
}

export function useGetApiJwtIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.issue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.issue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtIssueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.issue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJwtIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.issue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.issue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtIssueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.issue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJwtPublicKeyKey(
  options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/public-key', keyArgs] as const
}

export function useGetApiJwtPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt['public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJwtPublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt['public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiJwtReconcileKey() {
  return ['api', '/api/jwt/reconcile', 'POST'] as const
}

export function usePostApiJwtReconcile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.jwt.reconcile.post>[0]
      options?: Parameters<typeof client.api.jwt.reconcile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiJwtReconcileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.jwt.reconcile.post>[0]
        options?: Parameters<typeof client.api.jwt.reconcile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.jwt.reconcile.post>[0]
            options?: Parameters<typeof client.api.jwt.reconcile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jwt.reconcile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJwtRefreshKey(options?: Parameters<typeof client.api.jwt.refresh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/refresh', keyArgs] as const
}

export function useGetApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.refresh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtRefreshKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.refresh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.refresh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtRefreshKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.refresh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiJwtRefreshKey() {
  return ['api', '/api/jwt/refresh', 'POST'] as const
}

export function usePostApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.jwt.refresh.post>[0]
      options?: Parameters<typeof client.api.jwt.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiJwtRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.jwt.refresh.post>[0]
        options?: Parameters<typeof client.api.jwt.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.jwt.refresh.post>[0]
            options?: Parameters<typeof client.api.jwt.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jwt.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiJwtRefreshKey() {
  return ['api', '/api/jwt/refresh', 'DELETE'] as const
}

export function useDeleteApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.jwt.refresh.delete>[0]
      options?: Parameters<typeof client.api.jwt.refresh.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiJwtRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.jwt.refresh.delete>[0]
        options?: Parameters<typeof client.api.jwt.refresh.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.jwt.refresh.delete>[0]
            options?: Parameters<typeof client.api.jwt.refresh.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jwt.refresh.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJwtRefreshTokenIdKey(
  params: Parameters<typeof client.api.jwt.refresh>[0],
) {
  return ['api', '/api/jwt/refresh/{tokenId}', params] as const
}

export function useGetApiJwtRefreshTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtRefreshTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.refresh(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJwtRefreshTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJwtRefreshTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.refresh(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiJwtRefreshTokenIdKey() {
  return ['api', '/api/jwt/refresh/{tokenId}', 'DELETE'] as const
}

export function useDeleteApiJwtRefreshTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiJwtRefreshTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jwt.refresh(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJwtValidateKey() {
  return ['api', '/api/jwt/validate'] as const
}

export function useGetApiJwtValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiJwtValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJwtValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jwt.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiJwtValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jwt.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiJwtVendKey() {
  return ['api', '/api/jwt/vend', 'POST'] as const
}

export function usePostApiJwtVend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.vend.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jwt.vend.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.jwt.vend.post>[0]
      options?: Parameters<typeof client.api.jwt.vend.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiJwtVendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.jwt.vend.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.jwt.vend.post>[0]
        options?: Parameters<typeof client.api.jwt.vend.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.jwt.vend.post>[0]
            options?: Parameters<typeof client.api.jwt.vend.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jwt.vend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeyKey() {
  return ['api', '/api/key'] as const
}

export function useGetApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeyGenerateKey() {
  return ['api', '/api/key/generate', 'POST'] as const
}

export function usePostApiKeyGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.generate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.generate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.key.generate.post>[0]
      options?: Parameters<typeof client.api.key.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.key.generate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.key.generate.post>[0]
        options?: Parameters<typeof client.api.key.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.key.generate.post>[0]
            options?: Parameters<typeof client.api.key.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeyGenerateKeyIdKey() {
  return ['api', '/api/key/generate/{keyId}', 'POST'] as const
}

export function usePostApiKeyGenerateKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.key.generate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key.generate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.key.generate>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyGenerateKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key.generate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.key.generate>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.key.generate>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.key.generate>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key.generate(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeyImportKey() {
  return ['api', '/api/key/import', 'POST'] as const
}

export function usePostApiKeyImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.key.import.post>[0]
      options?: Parameters<typeof client.api.key.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.key.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.key.import.post>[0]
        options?: Parameters<typeof client.api.key.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.key.import.post>[0]
            options?: Parameters<typeof client.api.key.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeyImportKeyIdKey() {
  return ['api', '/api/key/import/{keyId}', 'POST'] as const
}

export function usePostApiKeyImportKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.key.import>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key.import>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.key.import>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyImportKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key.import>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.key.import>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.key.import>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.key.import>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key.import(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeySearchKey(options?: Parameters<typeof client.api.key.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/key/search', keyArgs] as const
}

export function useGetApiKeySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.key.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.key.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeySearchKey() {
  return ['api', '/api/key/search', 'POST'] as const
}

export function usePostApiKeySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.key.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.key.search.post>[0]
      options?: Parameters<typeof client.api.key.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeySearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.key.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.key.search.post>[0]
        options?: Parameters<typeof client.api.key.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.key.search.post>[0]
            options?: Parameters<typeof client.api.key.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeyKeyIdKey(params: Parameters<typeof client.api.key>[0]) {
  return ['api', '/api/key/{keyId}', params] as const
}

export function useGetApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeyKeyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiKeyKeyIdKey() {
  return ['api', '/api/key/{keyId}', 'PUT'] as const
}

export function usePutApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.key>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.key>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.key>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.key>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiKeyKeyIdKey() {
  return ['api', '/api/key/{keyId}', 'DELETE'] as const
}

export function useDeleteApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.key>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeyKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.key>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.key>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.key>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.key(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLambdaKey(options?: Parameters<typeof client.api.lambda.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lambda', keyArgs] as const
}

export function useGetApiLambda<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.lambda.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLambdaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.lambda.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLambda<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.lambda.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLambdaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.lambda.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLambdaKey() {
  return ['api', '/api/lambda', 'POST'] as const
}

export function usePostApiLambda<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.lambda.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.lambda.post>[0]
      options?: Parameters<typeof client.api.lambda.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLambdaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.lambda.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.lambda.post>[0]
        options?: Parameters<typeof client.api.lambda.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.lambda.post>[0]
            options?: Parameters<typeof client.api.lambda.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLambdaSearchKey() {
  return ['api', '/api/lambda/search', 'POST'] as const
}

export function usePostApiLambdaSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.lambda.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.lambda.search.post>[0]
      options?: Parameters<typeof client.api.lambda.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLambdaSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.lambda.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.lambda.search.post>[0]
        options?: Parameters<typeof client.api.lambda.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.lambda.search.post>[0]
            options?: Parameters<typeof client.api.lambda.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLambdaLambdaIdKey(params: Parameters<typeof client.api.lambda>[0]) {
  return ['api', '/api/lambda/{lambdaId}', params] as const
}

export function useGetApiLambdaLambdaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.lambda>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLambdaLambdaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.lambda(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLambdaLambdaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.lambda>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLambdaLambdaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.lambda(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLambdaLambdaIdKey() {
  return ['api', '/api/lambda/{lambdaId}', 'PUT'] as const
}

export function usePutApiLambdaLambdaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLambdaLambdaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.lambda>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLambdaLambdaIdKey() {
  return ['api', '/api/lambda/{lambdaId}', 'POST'] as const
}

export function usePostApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLambdaLambdaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.lambda>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLambdaLambdaIdKey() {
  return ['api', '/api/lambda/{lambdaId}', 'DELETE'] as const
}

export function useDeleteApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLambdaLambdaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLambdaLambdaIdKey() {
  return ['api', '/api/lambda/{lambdaId}', 'PATCH'] as const
}

export function usePatchApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLambdaLambdaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.lambda>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.lambda>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.lambda>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.lambda>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.lambda(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiLoginKey() {
  return ['api', '/api/login', 'PUT'] as const
}

export function usePutApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.login.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.login.put>[0]
      options?: Parameters<typeof client.api.login.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.login.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.login.put>[0]
        options?: Parameters<typeof client.api.login.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.login.put>[0]
            options?: Parameters<typeof client.api.login.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.login.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLoginKey() {
  return ['api', '/api/login', 'POST'] as const
}

export function usePostApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.login.post>[0]
      options?: Parameters<typeof client.api.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.login.post>[0]
        options?: Parameters<typeof client.api.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.login.post>[0]
            options?: Parameters<typeof client.api.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiLoginUserIdApplicationIdKey() {
  return ['api', '/api/login/{userId}/{applicationId}', 'PUT'] as const
}

export function usePutApiLoginUserIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.login>[0],
  params2: Parameters<ReturnType<typeof client.api.login>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLoginUserIdApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.login(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogoutKey() {
  return ['api', '/api/logout', 'POST'] as const
}

export function usePostApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logout.post>[0]
      options?: Parameters<typeof client.api.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logout.post>[0]
        options?: Parameters<typeof client.api.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logout.post>[0]
            options?: Parameters<typeof client.api.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMessageTemplateKey() {
  return ['api', '/api/message/template'] as const
}

export function useGetApiMessageTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.message.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.message.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMessageTemplateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.message.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.message.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessageTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.message.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.message.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMessageTemplateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.message.template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.message.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiMessageTemplateKey() {
  return ['api', '/api/message/template', 'POST'] as const
}

export function usePostApiMessageTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.message.template.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.message.template.post>[0]
      options?: Parameters<typeof client.api.message.template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMessageTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.message.template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.message.template.post>[0]
        options?: Parameters<typeof client.api.message.template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.message.template.post>[0]
            options?: Parameters<typeof client.api.message.template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiMessageTemplatePreviewKey() {
  return ['api', '/api/message/template/preview', 'POST'] as const
}

export function usePostApiMessageTemplatePreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.message.template.preview.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.message.template.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.message.template.preview.post>[0]
      options?: Parameters<typeof client.api.message.template.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMessageTemplatePreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.message.template.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.message.template.preview.post>[0]
        options?: Parameters<typeof client.api.message.template.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.message.template.preview.post>[0]
            options?: Parameters<typeof client.api.message.template.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message.template.preview.post(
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

export function getGetApiMessageTemplateMessageTemplateIdKey(
  params: Parameters<typeof client.api.message.template>[0],
) {
  return ['api', '/api/message/template/{messageTemplateId}', params] as const
}

export function useGetApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.message.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageTemplateMessageTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.message.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.message.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageTemplateMessageTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.message.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiMessageTemplateMessageTemplateIdKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'PUT'] as const
}

export function usePutApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMessageTemplateMessageTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.message.template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.message.template>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message.template(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiMessageTemplateMessageTemplateIdKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'POST'] as const
}

export function usePostApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMessageTemplateMessageTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.message.template>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.message.template>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message
          .template(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiMessageTemplateMessageTemplateIdKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'DELETE'] as const
}

export function useDeleteApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMessageTemplateMessageTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message
          .template(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiMessageTemplateMessageTemplateIdKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'PATCH'] as const
}

export function usePatchApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiMessageTemplateMessageTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.message.template>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.message.template>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.message.template>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.message.template>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.message
          .template(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMessengerKey() {
  return ['api', '/api/messenger'] as const
}

export function useGetApiMessenger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.messenger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMessengerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.messenger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessenger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.messenger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMessengerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.messenger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiMessengerKey() {
  return ['api', '/api/messenger', 'POST'] as const
}

export function usePostApiMessenger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.messenger.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.messenger.post>[0]
      options?: Parameters<typeof client.api.messenger.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMessengerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.messenger.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.messenger.post>[0]
        options?: Parameters<typeof client.api.messenger.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.messenger.post>[0]
            options?: Parameters<typeof client.api.messenger.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.messenger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMessengerMessengerIdKey(
  params: Parameters<typeof client.api.messenger>[0],
) {
  return ['api', '/api/messenger/{messengerId}', params] as const
}

export function useGetApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.messenger>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessengerMessengerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.messenger(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.messenger>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessengerMessengerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.messenger(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiMessengerMessengerIdKey() {
  return ['api', '/api/messenger/{messengerId}', 'PUT'] as const
}

export function usePutApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMessengerMessengerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.messenger>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.messenger>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.messenger(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiMessengerMessengerIdKey() {
  return ['api', '/api/messenger/{messengerId}', 'POST'] as const
}

export function usePostApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMessengerMessengerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.messenger>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.messenger>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.messenger(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiMessengerMessengerIdKey() {
  return ['api', '/api/messenger/{messengerId}', 'DELETE'] as const
}

export function useDeleteApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMessengerMessengerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.messenger(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiMessengerMessengerIdKey() {
  return ['api', '/api/messenger/{messengerId}', 'PATCH'] as const
}

export function usePatchApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiMessengerMessengerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.messenger>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.messenger>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.messenger>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.messenger>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.messenger(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPasswordlessLoginKey() {
  return ['api', '/api/passwordless/login', 'POST'] as const
}

export function usePostApiPasswordlessLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.passwordless.login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.passwordless.login.post>[0]
      options?: Parameters<typeof client.api.passwordless.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPasswordlessLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.passwordless.login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.passwordless.login.post>[0]
        options?: Parameters<typeof client.api.passwordless.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.passwordless.login.post>[0]
            options?: Parameters<typeof client.api.passwordless.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.passwordless.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPasswordlessSendKey() {
  return ['api', '/api/passwordless/send', 'POST'] as const
}

export function usePostApiPasswordlessSend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.passwordless.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.passwordless.send.post>[0]
      options?: Parameters<typeof client.api.passwordless.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPasswordlessSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.passwordless.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.passwordless.send.post>[0]
        options?: Parameters<typeof client.api.passwordless.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.passwordless.send.post>[0]
            options?: Parameters<typeof client.api.passwordless.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.passwordless.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPasswordlessStartKey() {
  return ['api', '/api/passwordless/start', 'POST'] as const
}

export function usePostApiPasswordlessStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.passwordless.start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.passwordless.start.post>[0]
      options?: Parameters<typeof client.api.passwordless.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPasswordlessStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.passwordless.start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.passwordless.start.post>[0]
        options?: Parameters<typeof client.api.passwordless.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.passwordless.start.post>[0]
            options?: Parameters<typeof client.api.passwordless.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.passwordless.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiReactorKey() {
  return ['api', '/api/reactor'] as const
}

export function useGetApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.reactor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReactorKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.reactor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.reactor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReactorKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.reactor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiReactorKey() {
  return ['api', '/api/reactor', 'PUT'] as const
}

export function usePutApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.reactor.put>[0]
      options?: Parameters<typeof client.api.reactor.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiReactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.reactor.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.reactor.put>[0]
        options?: Parameters<typeof client.api.reactor.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.reactor.put>[0]
            options?: Parameters<typeof client.api.reactor.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.reactor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiReactorKey() {
  return ['api', '/api/reactor', 'POST'] as const
}

export function usePostApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.reactor.post>[0]
      options?: Parameters<typeof client.api.reactor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiReactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.reactor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.reactor.post>[0]
        options?: Parameters<typeof client.api.reactor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.reactor.post>[0]
            options?: Parameters<typeof client.api.reactor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.reactor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiReactorKey() {
  return ['api', '/api/reactor', 'DELETE'] as const
}

export function useDeleteApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.reactor.delete>[0]
      options?: Parameters<typeof client.api.reactor.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiReactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.reactor.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.reactor.delete>[0]
        options?: Parameters<typeof client.api.reactor.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.reactor.delete>[0]
            options?: Parameters<typeof client.api.reactor.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.reactor.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiReactorMetricsKey() {
  return ['api', '/api/reactor/metrics'] as const
}

export function useGetApiReactorMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.reactor.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReactorMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.reactor.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReactorMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.reactor.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReactorMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.reactor.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportDailyActiveUserKey(
  options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/daily-active-user', keyArgs] as const
}

export function useGetApiReportDailyActiveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportDailyActiveUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report['daily-active-user'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportDailyActiveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportDailyActiveUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report['daily-active-user'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportLoginKey(
  options?: Parameters<typeof client.api.report.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/login', keyArgs] as const
}

export function useGetApiReportLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportMonthlyActiveUserKey(
  options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/monthly-active-user', keyArgs] as const
}

export function useGetApiReportMonthlyActiveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportMonthlyActiveUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report['monthly-active-user'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportMonthlyActiveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportMonthlyActiveUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report['monthly-active-user'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportRegistrationKey(
  options?: Parameters<typeof client.api.report.registration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/registration', keyArgs] as const
}

export function useGetApiReportRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.registration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.report.registration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.registration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRegistrationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.report.registration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.registration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.registration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.report.registration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.registration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRegistrationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.report.registration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.registration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportTotalsKey(
  options?: Parameters<typeof client.api.report.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/totals', keyArgs] as const
}

export function useGetApiReportTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.totals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.totals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.report.totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.report.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStatusKey() {
  return ['api', '/api/status'] as const
}

export function useGetApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSystemConfigurationKey() {
  return ['api', '/api/system-configuration'] as const
}

export function useGetApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['system-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['system-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['system-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['system-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiSystemConfigurationKey() {
  return ['api', '/api/system-configuration', 'PUT'] as const
}

export function usePutApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['system-configuration']['put']>[0]
      options?: Parameters<(typeof client.api)['system-configuration']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSystemConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['system-configuration']['put']>[0]
        options?: Parameters<(typeof client.api)['system-configuration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['system-configuration']['put']>[0]
            options?: Parameters<(typeof client.api)['system-configuration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['system-configuration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiSystemConfigurationKey() {
  return ['api', '/api/system-configuration', 'PATCH'] as const
}

export function usePatchApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['system-configuration']['patch']>[0]
      options?: Parameters<(typeof client.api)['system-configuration']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSystemConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['system-configuration']['patch']>[0]
        options?: Parameters<(typeof client.api)['system-configuration']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['system-configuration']['patch']>[0]
            options?: Parameters<(typeof client.api)['system-configuration']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['system-configuration'].patch(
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

export function getPostApiSystemAuditLogKey() {
  return ['api', '/api/system/audit-log', 'POST'] as const
}

export function usePostApiSystemAuditLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.system)['audit-log']['post']>[0]
      options?: Parameters<(typeof client.api.system)['audit-log']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemAuditLogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.system)['audit-log']['post']>[0]
        options?: Parameters<(typeof client.api.system)['audit-log']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.system)['audit-log']['post']>[0]
            options?: Parameters<(typeof client.api.system)['audit-log']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system['audit-log'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSystemAuditLogSearchKey() {
  return ['api', '/api/system/audit-log/search', 'POST'] as const
}

export function usePostApiSystemAuditLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemAuditLogSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[0]
        options?: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[0]
            options?: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system['audit-log'].search.post(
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

export function getGetApiSystemAuditLogAuditLogIdKey(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
) {
  return ['api', '/api/system/audit-log/{auditLogId}', params] as const
}

export function useGetApiSystemAuditLogAuditLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['audit-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemAuditLogAuditLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system['audit-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemAuditLogAuditLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['audit-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemAuditLogAuditLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system['audit-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSystemEventLogSearchKey() {
  return ['api', '/api/system/event-log/search', 'POST'] as const
}

export function usePostApiSystemEventLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.system)['event-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['event-log']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemEventLogSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.system)['event-log']['search']['post']>[0]
        options?: Parameters<(typeof client.api.system)['event-log']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.system)['event-log']['search']['post']>[0]
            options?: Parameters<(typeof client.api.system)['event-log']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system['event-log'].search.post(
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

export function getGetApiSystemEventLogEventLogIdKey(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
) {
  return ['api', '/api/system/event-log/{eventLogId}', params] as const
}

export function useGetApiSystemEventLogEventLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['event-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemEventLogEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system['event-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemEventLogEventLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['event-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemEventLogEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system['event-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSystemLoginRecordSearchKey() {
  return ['api', '/api/system/login-record/search', 'POST'] as const
}

export function usePostApiSystemLoginRecordSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.system)['login-record']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['login-record']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemLoginRecordSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.system)['login-record']['search']['post']>[0]
        options?: Parameters<(typeof client.api.system)['login-record']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.system)['login-record']['search']['post']>[0]
            options?: Parameters<(typeof client.api.system)['login-record']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system['login-record'].search.post(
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

export function getGetApiSystemReindexKey() {
  return ['api', '/api/system/reindex'] as const
}

export function useGetApiSystemReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.system.reindex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSystemReindexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system.reindex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.system.reindex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSystemReindexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system.reindex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSystemReindexKey() {
  return ['api', '/api/system/reindex', 'POST'] as const
}

export function usePostApiSystemReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.system.reindex.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.system.reindex.post>[0]
      options?: Parameters<typeof client.api.system.reindex.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemReindexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.system.reindex.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.system.reindex.post>[0]
        options?: Parameters<typeof client.api.system.reindex.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.system.reindex.post>[0]
            options?: Parameters<typeof client.api.system.reindex.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system.reindex.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSystemVersionKey() {
  return ['api', '/api/system/version'] as const
}

export function useGetApiSystemVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.system.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSystemVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.system.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSystemVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.system.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSystemWebhookAttemptLogWebhookAttemptLogIdKey(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
) {
  return ['api', '/api/system/webhook-attempt-log/{webhookAttemptLogId}', params] as const
}

export function useGetApiSystemWebhookAttemptLogWebhookAttemptLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemWebhookAttemptLogWebhookAttemptLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.system['webhook-attempt-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemWebhookAttemptLogWebhookAttemptLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemWebhookAttemptLogWebhookAttemptLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.system['webhook-attempt-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSystemWebhookEventLogSearchKey() {
  return ['api', '/api/system/webhook-event-log/search', 'POST'] as const
}

export function usePostApiSystemWebhookEventLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSystemWebhookEventLogSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[0]
        options?: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[0]
            options?: Parameters<
              (typeof client.api.system)['webhook-event-log']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.system['webhook-event-log'].search.post(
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

export function getGetApiSystemWebhookEventLogWebhookEventLogIdKey(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
) {
  return ['api', '/api/system/webhook-event-log/{webhookEventLogId}', params] as const
}

export function useGetApiSystemWebhookEventLogWebhookEventLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemWebhookEventLogWebhookEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.system['webhook-event-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSystemWebhookEventLogWebhookEventLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSystemWebhookEventLogWebhookEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.system['webhook-event-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTenantKey() {
  return ['api', '/api/tenant'] as const
}

export function useGetApiTenant<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tenant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTenantKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tenant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTenant<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tenant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTenantKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tenant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTenantKey() {
  return ['api', '/api/tenant', 'POST'] as const
}

export function usePostApiTenant<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tenant.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.tenant.post>[0]
      options?: Parameters<typeof client.api.tenant.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTenantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.tenant.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.tenant.post>[0]
        options?: Parameters<typeof client.api.tenant.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.tenant.post>[0]
            options?: Parameters<typeof client.api.tenant.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTenantManagerKey() {
  return ['api', '/api/tenant-manager'] as const
}

export function useGetApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['tenant-manager']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTenantManagerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['tenant-manager'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['tenant-manager']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTenantManagerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['tenant-manager'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTenantManagerKey() {
  return ['api', '/api/tenant-manager', 'PUT'] as const
}

export function usePutApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['tenant-manager']['put']>[0]
      options?: Parameters<(typeof client.api)['tenant-manager']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTenantManagerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['tenant-manager']['put']>[0]
        options?: Parameters<(typeof client.api)['tenant-manager']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['tenant-manager']['put']>[0]
            options?: Parameters<(typeof client.api)['tenant-manager']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiTenantManagerKey() {
  return ['api', '/api/tenant-manager', 'PATCH'] as const
}

export function usePatchApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['tenant-manager']['patch']>[0]
      options?: Parameters<(typeof client.api)['tenant-manager']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiTenantManagerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['tenant-manager']['patch']>[0]
        options?: Parameters<(typeof client.api)['tenant-manager']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['tenant-manager']['patch']>[0]
            options?: Parameters<(typeof client.api)['tenant-manager']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiTenantManagerIdentityProviderTypeKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'PUT'] as const
}

export function usePutApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTenantManagerIdentityProviderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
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
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager']
          ['identity-provider'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTenantManagerIdentityProviderTypeKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'POST'] as const
}

export function usePostApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTenantManagerIdentityProviderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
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
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager']
          ['identity-provider'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTenantManagerIdentityProviderTypeKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'DELETE'] as const
}

export function useDeleteApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTenantManagerIdentityProviderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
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
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager']
          ['identity-provider'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiTenantManagerIdentityProviderTypeKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'PATCH'] as const
}

export function usePatchApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiTenantManagerIdentityProviderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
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
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['tenant-manager']
          ['identity-provider'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTenantPasswordValidationRulesKey() {
  return ['api', '/api/tenant/password-validation-rules'] as const
}

export function useGetApiTenantPasswordValidationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.tenant)['password-validation-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantPasswordValidationRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.tenant['password-validation-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTenantPasswordValidationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.tenant)['password-validation-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantPasswordValidationRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.tenant['password-validation-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTenantPasswordValidationRulesTenantIdKey(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
) {
  return ['api', '/api/tenant/password-validation-rules/{tenantId}', params] as const
}

export function useGetApiTenantPasswordValidationRulesTenantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantPasswordValidationRulesTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.tenant['password-validation-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTenantPasswordValidationRulesTenantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantPasswordValidationRulesTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.tenant['password-validation-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTenantSearchKey() {
  return ['api', '/api/tenant/search', 'POST'] as const
}

export function usePostApiTenantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tenant.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.tenant.search.post>[0]
      options?: Parameters<typeof client.api.tenant.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTenantSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.tenant.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.tenant.search.post>[0]
        options?: Parameters<typeof client.api.tenant.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.tenant.search.post>[0]
            options?: Parameters<typeof client.api.tenant.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTenantTenantIdKey(params: Parameters<typeof client.api.tenant>[0]) {
  return ['api', '/api/tenant/{tenantId}', params] as const
}

export function useGetApiTenantTenantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.tenant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tenant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTenantTenantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.tenant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTenantTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tenant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTenantTenantIdKey() {
  return ['api', '/api/tenant/{tenantId}', 'PUT'] as const
}

export function usePutApiTenantTenantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tenant>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.tenant>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTenantTenantIdKey() {
  return ['api', '/api/tenant/{tenantId}', 'POST'] as const
}

export function usePostApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tenant>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tenant>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTenantTenantIdKey() {
  return ['api', '/api/tenant/{tenantId}', 'DELETE'] as const
}

export function useDeleteApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tenant>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.tenant>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiTenantTenantIdKey() {
  return ['api', '/api/tenant/{tenantId}', 'PATCH'] as const
}

export function usePatchApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiTenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tenant>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.tenant>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tenant>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.tenant>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tenant(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiThemeKey() {
  return ['api', '/api/theme'] as const
}

export function useGetApiTheme<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiThemeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTheme<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiThemeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiThemeKey() {
  return ['api', '/api/theme', 'POST'] as const
}

export function usePostApiTheme<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.theme.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.theme.post>[0]
      options?: Parameters<typeof client.api.theme.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiThemeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.theme.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.theme.post>[0]
        options?: Parameters<typeof client.api.theme.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.theme.post>[0]
            options?: Parameters<typeof client.api.theme.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiThemeSearchKey() {
  return ['api', '/api/theme/search', 'POST'] as const
}

export function usePostApiThemeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.theme.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.theme.search.post>[0]
      options?: Parameters<typeof client.api.theme.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiThemeSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.theme.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.theme.search.post>[0]
        options?: Parameters<typeof client.api.theme.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.theme.search.post>[0]
            options?: Parameters<typeof client.api.theme.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiThemeThemeIdKey(params: Parameters<typeof client.api.theme>[0]) {
  return ['api', '/api/theme/{themeId}', params] as const
}

export function useGetApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiThemeThemeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiThemeThemeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiThemeThemeIdKey() {
  return ['api', '/api/theme/{themeId}', 'PUT'] as const
}

export function usePutApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiThemeThemeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.theme>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.theme>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiThemeThemeIdKey() {
  return ['api', '/api/theme/{themeId}', 'POST'] as const
}

export function usePostApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiThemeThemeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.theme>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.theme>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiThemeThemeIdKey() {
  return ['api', '/api/theme/{themeId}', 'DELETE'] as const
}

export function useDeleteApiThemeThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.theme>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiThemeThemeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.theme>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.theme>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.theme>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiThemeThemeIdKey() {
  return ['api', '/api/theme/{themeId}', 'PATCH'] as const
}

export function usePatchApiThemeThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiThemeThemeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.theme>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.theme>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.theme>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.theme>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.theme(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTwoFactorLoginKey() {
  return ['api', '/api/two-factor/login', 'POST'] as const
}

export function usePostApiTwoFactorLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['two-factor']['login']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['login']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTwoFactorLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['two-factor']['login']['post']>[0]
        options?: Parameters<(typeof client.api)['two-factor']['login']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['two-factor']['login']['post']>[0]
            options?: Parameters<(typeof client.api)['two-factor']['login']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['two-factor'].login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTwoFactorSecretKey() {
  return ['api', '/api/two-factor/secret'] as const
}

export function useGetApiTwoFactorSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['two-factor']['secret']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTwoFactorSecretKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['two-factor'].secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTwoFactorSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['two-factor']['secret']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTwoFactorSecretKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['two-factor'].secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTwoFactorSendKey() {
  return ['api', '/api/two-factor/send', 'POST'] as const
}

export function usePostApiTwoFactorSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['two-factor']['send']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTwoFactorSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['two-factor']['send']['post']>[0]
        options?: Parameters<(typeof client.api)['two-factor']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['two-factor']['send']['post']>[0]
            options?: Parameters<(typeof client.api)['two-factor']['send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['two-factor'].send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTwoFactorSendTwoFactorIdKey() {
  return ['api', '/api/two-factor/send/{twoFactorId}', 'POST'] as const
}

export function usePostApiTwoFactorSendTwoFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['send']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTwoFactorSendTwoFactorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['two-factor']
          .send(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTwoFactorStartKey() {
  return ['api', '/api/two-factor/start', 'POST'] as const
}

export function usePostApiTwoFactorStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['two-factor']['start']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['start']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTwoFactorStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['two-factor']['start']['post']>[0]
        options?: Parameters<(typeof client.api)['two-factor']['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['two-factor']['start']['post']>[0]
            options?: Parameters<(typeof client.api)['two-factor']['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['two-factor'].start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTwoFactorStatusKey() {
  return ['api', '/api/two-factor/status', 'POST'] as const
}

export function usePostApiTwoFactorStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['two-factor']['status']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTwoFactorStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['two-factor']['status']['post']>[0]
        options?: Parameters<(typeof client.api)['two-factor']['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['two-factor']['status']['post']>[0]
            options?: Parameters<(typeof client.api)['two-factor']['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['two-factor'].status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTwoFactorStatusTwoFactorTrustIdKey(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/two-factor/status/{twoFactorTrustId}', params, keyArgs] as const
}

export function useGetApiTwoFactorStatusTwoFactorTrustId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTwoFactorStatusTwoFactorTrustIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['two-factor'].status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTwoFactorStatusTwoFactorTrustId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTwoFactorStatusTwoFactorTrustIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['two-factor'].status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUserKey(options?: Parameters<typeof client.api.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user', keyArgs] as const
}

export function useGetApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserKey() {
  return ['api', '/api/user', 'POST'] as const
}

export function usePostApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.post>[0]
      options?: Parameters<typeof client.api.user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.post>[0]
        options?: Parameters<typeof client.api.user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.post>[0]
            options?: Parameters<typeof client.api.user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserActionKey(
  options?: Parameters<(typeof client.api)['user-action']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-action', keyArgs] as const
}

export function useGetApiUserAction<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-action']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAction<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-action']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserActionKey() {
  return ['api', '/api/user-action', 'POST'] as const
}

export function usePostApiUserAction<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['user-action']['post']>[0]
      options?: Parameters<(typeof client.api)['user-action']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['user-action']['post']>[0]
        options?: Parameters<(typeof client.api)['user-action']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['user-action']['post']>[0]
            options?: Parameters<(typeof client.api)['user-action']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserActionReasonKey() {
  return ['api', '/api/user-action-reason'] as const
}

export function useGetApiUserActionReason<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-action-reason']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionReasonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action-reason'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserActionReason<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-action-reason']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionReasonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action-reason'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserActionReasonKey() {
  return ['api', '/api/user-action-reason', 'POST'] as const
}

export function usePostApiUserActionReason<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['user-action-reason']['post']>[0]
      options?: Parameters<(typeof client.api)['user-action-reason']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserActionReasonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['user-action-reason']['post']>[0]
        options?: Parameters<(typeof client.api)['user-action-reason']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['user-action-reason']['post']>[0]
            options?: Parameters<(typeof client.api)['user-action-reason']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action-reason'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserActionReasonUserActionReasonIdKey(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
) {
  return ['api', '/api/user-action-reason/{userActionReasonId}', params] as const
}

export function useGetApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionReasonUserActionReasonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action-reason'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionReasonUserActionReasonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action-reason'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserActionReasonUserActionReasonIdKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'PUT'] as const
}

export function usePutApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserActionReasonUserActionReasonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action-reason'](params).put(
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

export function getPostApiUserActionReasonUserActionReasonIdKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'POST'] as const
}

export function usePostApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserActionReasonUserActionReasonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action-reason'](params).post(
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

export function getDeleteApiUserActionReasonUserActionReasonIdKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'DELETE'] as const
}

export function useDeleteApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserActionReasonUserActionReasonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action-reason'](params).delete(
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

export function getPatchApiUserActionReasonUserActionReasonIdKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'PATCH'] as const
}

export function usePatchApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiUserActionReasonUserActionReasonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action-reason'](params).patch(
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

export function getGetApiUserActionUserActionIdKey(
  params: Parameters<(typeof client.api)['user-action']>[0],
) {
  return ['api', '/api/user-action/{userActionId}', params] as const
}

export function useGetApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-action']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionUserActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-action']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionUserActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-action'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserActionUserActionIdKey() {
  return ['api', '/api/user-action/{userActionId}', 'PUT'] as const
}

export function usePutApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserActionUserActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserActionUserActionIdKey() {
  return ['api', '/api/user-action/{userActionId}', 'POST'] as const
}

export function usePostApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserActionUserActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserActionUserActionIdKey() {
  return ['api', '/api/user-action/{userActionId}', 'DELETE'] as const
}

export function useDeleteApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserActionUserActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action'](params).delete(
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

export function getPatchApiUserActionUserActionIdKey() {
  return ['api', '/api/user-action/{userActionId}', 'PATCH'] as const
}

export function usePatchApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiUserActionUserActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-action'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserActionKey(options?: Parameters<typeof client.api.user.action.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/action', keyArgs] as const
}

export function useGetApiUserAction<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.action.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.action.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAction<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.action.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.action.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserActionKey() {
  return ['api', '/api/user/action', 'POST'] as const
}

export function usePostApiUserAction<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.action.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.action.post>[0]
      options?: Parameters<typeof client.api.user.action.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.action.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.action.post>[0]
        options?: Parameters<typeof client.api.user.action.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.action.post>[0]
            options?: Parameters<typeof client.api.user.action.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserActionActionIdKey(
  params: Parameters<typeof client.api.user.action>[0],
) {
  return ['api', '/api/user/action/{actionId}', params] as const
}

export function useGetApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.action>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.action(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.action>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserActionActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.action(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserActionActionIdKey() {
  return ['api', '/api/user/action/{actionId}', 'PUT'] as const
}

export function usePutApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.action>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.action>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserActionActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.action>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.action>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.action>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.action>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.action(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserActionActionIdKey() {
  return ['api', '/api/user/action/{actionId}', 'DELETE'] as const
}

export function useDeleteApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.action>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.action>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserActionActionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.action>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.action>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.action>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.action>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.action(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserBulkKey() {
  return ['api', '/api/user/bulk', 'DELETE'] as const
}

export function useDeleteApiUserBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.bulk.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.bulk.delete>[0]
      options?: Parameters<typeof client.api.user.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.bulk.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.bulk.delete>[0]
        options?: Parameters<typeof client.api.user.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.bulk.delete>[0]
            options?: Parameters<typeof client.api.user.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserChangePasswordKey(
  options?: Parameters<(typeof client.api.user)['change-password']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/change-password', keyArgs] as const
}

export function useGetApiUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.user)['change-password']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserChangePasswordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['change-password'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.user)['change-password']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserChangePasswordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['change-password'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserChangePasswordKey() {
  return ['api', '/api/user/change-password', 'POST'] as const
}

export function usePostApiUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.user)['change-password']['post']>[0]
      options?: Parameters<(typeof client.api.user)['change-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.user)['change-password']['post']>[0]
        options?: Parameters<(typeof client.api.user)['change-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.user)['change-password']['post']>[0]
            options?: Parameters<(typeof client.api.user)['change-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['change-password'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserChangePasswordChangePasswordIdKey(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/change-password/{changePasswordId}', params, keyArgs] as const
}

export function useGetApiUserChangePasswordChangePasswordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserChangePasswordChangePasswordIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['change-password'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserChangePasswordChangePasswordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserChangePasswordChangePasswordIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['change-password'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserChangePasswordChangePasswordIdKey() {
  return ['api', '/api/user/change-password/{changePasswordId}', 'POST'] as const
}

export function usePostApiUserChangePasswordChangePasswordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserChangePasswordChangePasswordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['change-password'](params).post(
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

export function getPostApiUserCommentKey() {
  return ['api', '/api/user/comment', 'POST'] as const
}

export function usePostApiUserComment<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.comment.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.comment.post>[0]
      options?: Parameters<typeof client.api.user.comment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.comment.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.comment.post>[0]
        options?: Parameters<typeof client.api.user.comment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.comment.post>[0]
            options?: Parameters<typeof client.api.user.comment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.comment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserCommentSearchKey() {
  return ['api', '/api/user/comment/search', 'POST'] as const
}

export function usePostApiUserCommentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.user.comment.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.comment.search.post>[0]
      options?: Parameters<typeof client.api.user.comment.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserCommentSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.user.comment.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.comment.search.post>[0]
        options?: Parameters<typeof client.api.user.comment.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.comment.search.post>[0]
            options?: Parameters<typeof client.api.user.comment.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.comment.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserCommentUserIdKey(
  params: Parameters<typeof client.api.user.comment>[0],
) {
  return ['api', '/api/user/comment/{userId}', params] as const
}

export function useGetApiUserCommentUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.comment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.comment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserCommentUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.comment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserCommentUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.comment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.comment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserCommentUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.comment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUserConsentKey(
  options?: Parameters<typeof client.api.user.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/consent', keyArgs] as const
}

export function useGetApiUserConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserConsentKey() {
  return ['api', '/api/user/consent', 'POST'] as const
}

export function usePostApiUserConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.consent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.consent.post>[0]
      options?: Parameters<typeof client.api.user.consent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.consent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.consent.post>[0]
        options?: Parameters<typeof client.api.user.consent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.consent.post>[0]
            options?: Parameters<typeof client.api.user.consent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.consent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserConsentUserConsentIdKey(
  params: Parameters<typeof client.api.user.consent>[0],
) {
  return ['api', '/api/user/consent/{userConsentId}', params] as const
}

export function useGetApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.consent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserConsentUserConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.consent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.consent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserConsentUserConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.consent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserConsentUserConsentIdKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'PUT'] as const
}

export function usePutApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserConsentUserConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.consent>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.consent>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.consent(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserConsentUserConsentIdKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'POST'] as const
}

export function usePostApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserConsentUserConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.consent>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.consent>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.consent(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserConsentUserConsentIdKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'DELETE'] as const
}

export function useDeleteApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserConsentUserConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.consent(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiUserConsentUserConsentIdKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'PATCH'] as const
}

export function usePatchApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiUserConsentUserConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.consent(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserFamilyKey(options?: Parameters<typeof client.api.user.family.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/family', keyArgs] as const
}

export function useGetApiUserFamily<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.family.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserFamily<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.family.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserFamilyKey() {
  return ['api', '/api/user/family', 'POST'] as const
}

export function usePostApiUserFamily<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.family.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.family.post>[0]
      options?: Parameters<typeof client.api.user.family.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserFamilyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.family.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.family.post>[0]
        options?: Parameters<typeof client.api.user.family.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.family.post>[0]
            options?: Parameters<typeof client.api.user.family.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.family.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserFamilyPendingKey(
  options?: Parameters<typeof client.api.user.family.pending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/family/pending', keyArgs] as const
}

export function useGetApiUserFamilyPending<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.family.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserFamilyPending<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.family.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserFamilyRequestKey() {
  return ['api', '/api/user/family/request', 'POST'] as const
}

export function usePostApiUserFamilyRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.request.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.user.family.request.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.family.request.post>[0]
      options?: Parameters<typeof client.api.user.family.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserFamilyRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.user.family.request.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.family.request.post>[0]
        options?: Parameters<typeof client.api.user.family.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.family.request.post>[0]
            options?: Parameters<typeof client.api.user.family.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.family.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserFamilyFamilyIdKey(
  params: Parameters<typeof client.api.user.family>[0],
) {
  return ['api', '/api/user/family/{familyId}', params] as const
}

export function useGetApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.family>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyFamilyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user.family>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserFamilyFamilyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.family(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserFamilyFamilyIdKey() {
  return ['api', '/api/user/family/{familyId}', 'PUT'] as const
}

export function usePutApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.family>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.family>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserFamilyFamilyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.family>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.family>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.family>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.family>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.family(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserFamilyFamilyIdKey() {
  return ['api', '/api/user/family/{familyId}', 'POST'] as const
}

export function usePostApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.family>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.family>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserFamilyFamilyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.family>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.family>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.family>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.family>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.family(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserFamilyFamilyIdUserIdKey() {
  return ['api', '/api/user/family/{familyId}/{userId}', 'DELETE'] as const
}

export function useDeleteApiUserFamilyFamilyIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  params2: Parameters<ReturnType<typeof client.api.user.family>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserFamilyFamilyIdUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user
          .family(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserForgotPasswordKey() {
  return ['api', '/api/user/forgot-password', 'POST'] as const
}

export function usePostApiUserForgotPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.user)['forgot-password']['post']>[0]
      options?: Parameters<(typeof client.api.user)['forgot-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.user)['forgot-password']['post']>[0]
        options?: Parameters<(typeof client.api.user)['forgot-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.user)['forgot-password']['post']>[0]
            options?: Parameters<(typeof client.api.user)['forgot-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['forgot-password'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserImportKey() {
  return ['api', '/api/user/import', 'POST'] as const
}

export function usePostApiUserImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.import.post>[0]
      options?: Parameters<typeof client.api.user.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.import.post>[0]
        options?: Parameters<typeof client.api.user.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.import.post>[0]
            options?: Parameters<typeof client.api.user.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserRecentLoginKey(
  options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/recent-login', keyArgs] as const
}

export function useGetApiUserRecentLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserRecentLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['recent-login'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserRecentLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserRecentLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['recent-login'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserRefreshTokenImportKey() {
  return ['api', '/api/user/refresh-token/import', 'POST'] as const
}

export function usePostApiUserRefreshTokenImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[0]
      options?: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserRefreshTokenImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[0]
        options?: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[0]
            options?: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['refresh-token'].import.post(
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

export function getPostApiUserRegistrationKey() {
  return ['api', '/api/user/registration', 'POST'] as const
}

export function usePostApiUserRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.registration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.registration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.registration.post>[0]
      options?: Parameters<typeof client.api.user.registration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.user.registration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.registration.post>[0]
        options?: Parameters<typeof client.api.user.registration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.registration.post>[0]
            options?: Parameters<typeof client.api.user.registration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.registration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUserRegistrationUserIdKey() {
  return ['api', '/api/user/registration/{userId}', 'PUT'] as const
}

export function usePutApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserRegistrationUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.registration>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.registration>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user
          .registration(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserRegistrationUserIdKey() {
  return ['api', '/api/user/registration/{userId}', 'POST'] as const
}

export function usePostApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserRegistrationUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.registration>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.registration>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user
          .registration(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiUserRegistrationUserIdKey() {
  return ['api', '/api/user/registration/{userId}', 'PATCH'] as const
}

export function usePatchApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiUserRegistrationUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user
          .registration(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserRegistrationUserIdApplicationIdKey(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
) {
  return ['api', '/api/user/registration/{userId}/{applicationId}', params, params2] as const
}

export function useGetApiUserRegistrationUserIdApplicationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserRegistrationUserIdApplicationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user
          .registration(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserRegistrationUserIdApplicationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserRegistrationUserIdApplicationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user
          .registration(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiUserRegistrationUserIdApplicationIdKey() {
  return ['api', '/api/user/registration/{userId}/{applicationId}', 'DELETE'] as const
}

export function useDeleteApiUserRegistrationUserIdApplicationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.user.registration>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserRegistrationUserIdApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.user.registration>>['delete']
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
              ReturnType<ReturnType<typeof client.api.user.registration>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.user.registration>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user
          .registration(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserSearchKey(options?: Parameters<typeof client.api.user.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/search', keyArgs] as const
}

export function useGetApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.user.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserSearchKey() {
  return ['api', '/api/user/search', 'PUT'] as const
}

export function usePutApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.search.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.user.search.put>[0]
      options?: Parameters<typeof client.api.user.search.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.search.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.user.search.put>[0]
        options?: Parameters<typeof client.api.user.search.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.user.search.put>[0]
            options?: Parameters<typeof client.api.user.search.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.search.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserSearchKey() {
  return ['api', '/api/user/search', 'POST'] as const
}

export function usePostApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.user.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.user.search.post>[0]
      options?: Parameters<typeof client.api.user.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.user.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.user.search.post>[0]
        options?: Parameters<typeof client.api.user.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.user.search.post>[0]
            options?: Parameters<typeof client.api.user.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserTwoFactorRecoveryCodeUserIdKey(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
) {
  return ['api', '/api/user/two-factor/recovery-code/{userId}', params] as const
}

export function useGetApiUserTwoFactorRecoveryCodeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserTwoFactorRecoveryCodeUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['two-factor']
          ['recovery-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserTwoFactorRecoveryCodeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserTwoFactorRecoveryCodeUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user['two-factor']
          ['recovery-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUserTwoFactorRecoveryCodeUserIdKey() {
  return ['api', '/api/user/two-factor/recovery-code/{userId}', 'POST'] as const
}

export function usePostApiUserTwoFactorRecoveryCodeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserTwoFactorRecoveryCodeUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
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
              ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['two-factor']
          ['recovery-code'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUserTwoFactorUserIdKey() {
  return ['api', '/api/user/two-factor/{userId}', 'PUT'] as const
}

export function usePutApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserTwoFactorUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['two-factor'](params).put(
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

export function getPostApiUserTwoFactorUserIdKey() {
  return ['api', '/api/user/two-factor/{userId}', 'POST'] as const
}

export function usePostApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserTwoFactorUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['two-factor'](params).post(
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

export function getDeleteApiUserTwoFactorUserIdKey() {
  return ['api', '/api/user/two-factor/{userId}', 'DELETE'] as const
}

export function useDeleteApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserTwoFactorUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['two-factor'](params).delete(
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

export function getPutApiUserVerifyEmailKey() {
  return ['api', '/api/user/verify-email', 'PUT'] as const
}

export function usePutApiUserVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.user)['verify-email']['put']>[0]
      options?: Parameters<(typeof client.api.user)['verify-email']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.user)['verify-email']['put']>[0]
        options?: Parameters<(typeof client.api.user)['verify-email']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.user)['verify-email']['put']>[0]
            options?: Parameters<(typeof client.api.user)['verify-email']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['verify-email'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserVerifyEmailKey() {
  return ['api', '/api/user/verify-email', 'POST'] as const
}

export function usePostApiUserVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.user)['verify-email']['post']>[0]
      options?: Parameters<(typeof client.api.user)['verify-email']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.user)['verify-email']['post']>[0]
        options?: Parameters<(typeof client.api.user)['verify-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.user)['verify-email']['post']>[0]
            options?: Parameters<(typeof client.api.user)['verify-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['verify-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUserVerifyRegistrationKey() {
  return ['api', '/api/user/verify-registration', 'PUT'] as const
}

export function usePutApiUserVerifyRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.user)['verify-registration']['put']>[0]
      options?: Parameters<(typeof client.api.user)['verify-registration']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserVerifyRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.user)['verify-registration']['put']>[0]
        options?: Parameters<(typeof client.api.user)['verify-registration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.user)['verify-registration']['put']>[0]
            options?: Parameters<(typeof client.api.user)['verify-registration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['verify-registration'].put(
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

export function getPostApiUserVerifyRegistrationKey() {
  return ['api', '/api/user/verify-registration', 'POST'] as const
}

export function usePostApiUserVerifyRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.user)['verify-registration']['post']>[0]
      options?: Parameters<(typeof client.api.user)['verify-registration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserVerifyRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.user)['verify-registration']['post']>[0]
        options?: Parameters<(typeof client.api.user)['verify-registration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.user)['verify-registration']['post']>[0]
            options?: Parameters<(typeof client.api.user)['verify-registration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user['verify-registration'].post(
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

export function getGetApiUserUserIdKey(params: Parameters<typeof client.api.user>[0]) {
  return ['api', '/api/user/{userId}', params] as const
}

export function useGetApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserUserIdKey() {
  return ['api', '/api/user/{userId}', 'PUT'] as const
}

export function usePutApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUserUserIdKey() {
  return ['api', '/api/user/{userId}', 'POST'] as const
}

export function usePostApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.user>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserUserIdKey() {
  return ['api', '/api/user/{userId}', 'DELETE'] as const
}

export function useDeleteApiUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiUserUserIdKey() {
  return ['api', '/api/user/{userId}', 'PATCH'] as const
}

export function usePatchApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.user>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.user>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.user>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.user>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.user(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebauthnKey(options?: Parameters<typeof client.api.webauthn.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webauthn', keyArgs] as const
}

export function useGetApiWebauthn<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webauthn.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebauthnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webauthn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebauthn<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webauthn.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebauthnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webauthn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiWebauthnKey() {
  return ['api', '/api/webauthn', 'DELETE'] as const
}

export function useDeleteApiWebauthn<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.webauthn.delete>[0]
      options?: Parameters<typeof client.api.webauthn.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiWebauthnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.webauthn.delete>[0]
        options?: Parameters<typeof client.api.webauthn.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.webauthn.delete>[0]
            options?: Parameters<typeof client.api.webauthn.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebauthnAssertKey() {
  return ['api', '/api/webauthn/assert', 'POST'] as const
}

export function usePostApiWebauthnAssert<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.assert.post>[0]
      options?: Parameters<typeof client.api.webauthn.assert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnAssertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.assert.post>[0]
        options?: Parameters<typeof client.api.webauthn.assert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.assert.post>[0]
            options?: Parameters<typeof client.api.webauthn.assert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.assert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebauthnImportKey() {
  return ['api', '/api/webauthn/import', 'POST'] as const
}

export function usePostApiWebauthnImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.import.post>[0]
      options?: Parameters<typeof client.api.webauthn.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.import.post>[0]
        options?: Parameters<typeof client.api.webauthn.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.import.post>[0]
            options?: Parameters<typeof client.api.webauthn.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebauthnLoginKey() {
  return ['api', '/api/webauthn/login', 'POST'] as const
}

export function usePostApiWebauthnLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.login.post>[0]
      options?: Parameters<typeof client.api.webauthn.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.login.post>[0]
        options?: Parameters<typeof client.api.webauthn.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.login.post>[0]
            options?: Parameters<typeof client.api.webauthn.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebauthnRegisterCompleteKey() {
  return ['api', '/api/webauthn/register/complete', 'POST'] as const
}

export function usePostApiWebauthnRegisterComplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.register.complete.post>[0]
      options?: Parameters<typeof client.api.webauthn.register.complete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnRegisterCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.register.complete.post>[0]
        options?: Parameters<typeof client.api.webauthn.register.complete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.register.complete.post>[0]
            options?: Parameters<typeof client.api.webauthn.register.complete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.register.complete.post(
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

export function getPostApiWebauthnRegisterStartKey() {
  return ['api', '/api/webauthn/register/start', 'POST'] as const
}

export function usePostApiWebauthnRegisterStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.register.start.post>[0]
      options?: Parameters<typeof client.api.webauthn.register.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnRegisterStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.register.start.post>[0]
        options?: Parameters<typeof client.api.webauthn.register.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.register.start.post>[0]
            options?: Parameters<typeof client.api.webauthn.register.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.register.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebauthnStartKey() {
  return ['api', '/api/webauthn/start', 'POST'] as const
}

export function usePostApiWebauthnStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webauthn.start.post>[0]
      options?: Parameters<typeof client.api.webauthn.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebauthnStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webauthn.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webauthn.start.post>[0]
        options?: Parameters<typeof client.api.webauthn.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webauthn.start.post>[0]
            options?: Parameters<typeof client.api.webauthn.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebauthnIdKey(params: Parameters<typeof client.api.webauthn>[0]) {
  return ['api', '/api/webauthn/{id}', params] as const
}

export function useGetApiWebauthnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webauthn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebauthnIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webauthn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebauthnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webauthn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebauthnIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webauthn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiWebauthnIdKey() {
  return ['api', '/api/webauthn/{id}', 'DELETE'] as const
}

export function useDeleteApiWebauthnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiWebauthnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webauthn(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebhookKey() {
  return ['api', '/api/webhook'] as const
}

export function useGetApiWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiWebhookKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiWebhookKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiWebhookKey() {
  return ['api', '/api/webhook', 'POST'] as const
}

export function usePostApiWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webhook.post>[0]
      options?: Parameters<typeof client.api.webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webhook.post>[0]
        options?: Parameters<typeof client.api.webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webhook.post>[0]
            options?: Parameters<typeof client.api.webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebhookSearchKey(
  options?: Parameters<typeof client.api.webhook.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhook/search', keyArgs] as const
}

export function useGetApiWebhookSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhook.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhookSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebhookSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhook.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhookSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiWebhookSearchKey() {
  return ['api', '/api/webhook/search', 'POST'] as const
}

export function usePostApiWebhookSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhook.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webhook.search.post>[0]
      options?: Parameters<typeof client.api.webhook.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebhookSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webhook.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webhook.search.post>[0]
        options?: Parameters<typeof client.api.webhook.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webhook.search.post>[0]
            options?: Parameters<typeof client.api.webhook.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebhookWebhookIdKey(params: Parameters<typeof client.api.webhook>[0]) {
  return ['api', '/api/webhook/{webhookId}', params] as const
}

export function useGetApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webhook>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhookWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webhook>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhookWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhook(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiWebhookWebhookIdKey() {
  return ['api', '/api/webhook/{webhookId}', 'PUT'] as const
}

export function usePutApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.webhook>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhook>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebhookWebhookIdKey() {
  return ['api', '/api/webhook/{webhookId}', 'POST'] as const
}

export function usePostApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.webhook>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhook>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiWebhookWebhookIdKey() {
  return ['api', '/api/webhook/{webhookId}', 'DELETE'] as const
}

export function useDeleteApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiWebhookWebhookIdKey() {
  return ['api', '/api/webhook/{webhookId}', 'PATCH'] as const
}

export function usePatchApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhook>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhook>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.webhook>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhook>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhook(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2DeviceApproveKey() {
  return ['oauth2', '/oauth2/device/approve', 'POST'] as const
}

export function usePostOauth2DeviceApprove<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.approve.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.approve.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.device.approve.post>[0]
      options?: Parameters<typeof client.oauth2.device.approve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2DeviceApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.device.approve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.device.approve.post>[0]
        options?: Parameters<typeof client.oauth2.device.approve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.device.approve.post>[0]
            options?: Parameters<typeof client.oauth2.device.approve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.device.approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2DeviceUserCodeKey() {
  return ['oauth2', '/oauth2/device/user-code', 'POST'] as const
}

export function usePostOauth2DeviceUserCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[0]
      options?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2DeviceUserCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[0]
        options?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[0]
            options?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.device['user-code'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2DeviceValidateKey(
  options?: Parameters<typeof client.oauth2.device.validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/device/validate', keyArgs] as const
}

export function useGetOauth2DeviceValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.device.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2DeviceValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.device.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2DeviceValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.device.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2DeviceValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.device.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2DeviceAuthorizeKey() {
  return ['oauth2', '/oauth2/device_authorize', 'POST'] as const
}

export function usePostOauth2DeviceAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.device_authorize.post>[0]
      options?: Parameters<typeof client.oauth2.device_authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2DeviceAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.device_authorize.post>[0]
        options?: Parameters<typeof client.oauth2.device_authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.device_authorize.post>[0]
            options?: Parameters<typeof client.oauth2.device_authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.device_authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2IntrospectKey() {
  return ['oauth2', '/oauth2/introspect', 'POST'] as const
}

export function usePostOauth2Introspect<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.introspect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.introspect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.introspect.post>[0]
      options?: Parameters<typeof client.oauth2.introspect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2IntrospectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.introspect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.introspect.post>[0]
        options?: Parameters<typeof client.oauth2.introspect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.introspect.post>[0]
            options?: Parameters<typeof client.oauth2.introspect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.introspect.post(arg.body, arg.options)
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

export function getGetOauth2UserinfoKey() {
  return ['oauth2', '/oauth2/userinfo'] as const
}

export function useGetOauth2Userinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.userinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2UserinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.userinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2Userinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.userinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2UserinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.userinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
