import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getGetAnythingApiKeyKey() {
  return ['anything', '/anything/apiKey'] as const
}

export function useGetAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.apiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.apiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.apiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.apiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnythingApiKeyKey() {
  return ['anything', '/anything/apiKey', 'PUT'] as const
}

export function usePutAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.apiKey.put>[0]
      options?: Parameters<typeof client.anything.apiKey.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.apiKey.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.apiKey.put>[0]
        options?: Parameters<typeof client.anything.apiKey.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.apiKey.put>[0]
            options?: Parameters<typeof client.anything.apiKey.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.apiKey.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingApiKeyKey() {
  return ['anything', '/anything/apiKey', 'POST'] as const
}

export function usePostAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.apiKey.post>[0]
      options?: Parameters<typeof client.anything.apiKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.apiKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.apiKey.post>[0]
        options?: Parameters<typeof client.anything.apiKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.apiKey.post>[0]
            options?: Parameters<typeof client.anything.apiKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.apiKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingBasicKey() {
  return ['anything', '/anything/basic', 'POST'] as const
}

export function usePostAnythingBasic<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.basic.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.basic.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.basic.post>[0]
      options?: Parameters<typeof client.anything.basic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingBasicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.basic.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.basic.post>[0]
        options?: Parameters<typeof client.anything.basic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.basic.post>[0]
            options?: Parameters<typeof client.anything.basic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.basic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAnythingBearerKey() {
  return ['anything', '/anything/bearer', 'PUT'] as const
}

export function usePutAnythingBearer<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.bearer.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.bearer.put>[0]
      options?: Parameters<typeof client.anything.bearer.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.bearer.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.bearer.put>[0]
        options?: Parameters<typeof client.anything.bearer.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.bearer.put>[0]
            options?: Parameters<typeof client.anything.bearer.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.bearer.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingBearerKey() {
  return ['anything', '/anything/bearer', 'POST'] as const
}

export function usePostAnythingBearer<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.bearer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.bearer.post>[0]
      options?: Parameters<typeof client.anything.bearer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.bearer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.bearer.post>[0]
        options?: Parameters<typeof client.anything.bearer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.bearer.post>[0]
            options?: Parameters<typeof client.anything.bearer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.bearer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingOauth2Key() {
  return ['anything', '/anything/oauth2'] as const
}

export function useGetAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.oauth2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingOauth2Key() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.oauth2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingOauth2Key() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnythingOauth2Key() {
  return ['anything', '/anything/oauth2', 'PUT'] as const
}

export function usePutAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.oauth2.put>[0]
      options?: Parameters<typeof client.anything.oauth2.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingOauth2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.oauth2.put>[0]
        options?: Parameters<typeof client.anything.oauth2.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.oauth2.put>[0]
            options?: Parameters<typeof client.anything.oauth2.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.oauth2.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingOauth2Key() {
  return ['anything', '/anything/oauth2', 'POST'] as const
}

export function usePostAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.oauth2.post>[0]
      options?: Parameters<typeof client.anything.oauth2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOauth2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.oauth2.post>[0]
        options?: Parameters<typeof client.anything.oauth2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.oauth2.post>[0]
            options?: Parameters<typeof client.anything.oauth2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.oauth2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAnythingOauth2Key() {
  return ['anything', '/anything/oauth2', 'DELETE'] as const
}

export function useDeleteAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.oauth2.delete>[0]
      options?: Parameters<typeof client.anything.oauth2.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnythingOauth2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.oauth2.delete>[0]
        options?: Parameters<typeof client.anything.oauth2.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.oauth2.delete>[0]
            options?: Parameters<typeof client.anything.oauth2.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.oauth2.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAnythingOauth2Key() {
  return ['anything', '/anything/oauth2', 'PATCH'] as const
}

export function usePatchAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.oauth2.patch>[0]
      options?: Parameters<typeof client.anything.oauth2.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingOauth2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.oauth2.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.oauth2.patch>[0]
        options?: Parameters<typeof client.anything.oauth2.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.oauth2.patch>[0]
            options?: Parameters<typeof client.anything.oauth2.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.oauth2.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingOpenIdConnectKey() {
  return ['anything', '/anything/openIdConnect', 'POST'] as const
}

export function usePostAnythingOpenIdConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.openIdConnect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.openIdConnect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.openIdConnect.post>[0]
      options?: Parameters<typeof client.anything.openIdConnect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOpenIdConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.anything.openIdConnect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.openIdConnect.post>[0]
        options?: Parameters<typeof client.anything.openIdConnect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.openIdConnect.post>[0]
            options?: Parameters<typeof client.anything.openIdConnect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.openIdConnect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingNoAuthKey() {
  return ['anything', '/anything/no-auth', 'POST'] as const
}

export function usePostAnythingNoAuth<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.anything)['no-auth']['post']>[0]
      options?: Parameters<(typeof client.anything)['no-auth']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNoAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.anything)['no-auth']['post']>[0]
        options?: Parameters<(typeof client.anything)['no-auth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.anything)['no-auth']['post']>[0]
            options?: Parameters<(typeof client.anything)['no-auth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['no-auth'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingOptionalAuthKey() {
  return ['anything', '/anything/optional-auth'] as const
}

export function useGetAnythingOptionalAuth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.anything)['optional-auth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingOptionalAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything['optional-auth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingOptionalAuth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.anything)['optional-auth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingOptionalAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything['optional-auth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStatus401Key() {
  return ['status', '/status/401', 'POST'] as const
}

export function usePostStatus401<
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.status)['401']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.status)['401']['post']>[0]
      options?: Parameters<(typeof client.status)['401']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatus401Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client.status)['401']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.status)['401']['post']>[0]
        options?: Parameters<(typeof client.status)['401']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.status)['401']['post']>[0]
            options?: Parameters<(typeof client.status)['401']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.status['401'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
