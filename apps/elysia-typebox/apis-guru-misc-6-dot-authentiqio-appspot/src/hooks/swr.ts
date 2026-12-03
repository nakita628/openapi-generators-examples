import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getKeyKey() {
  return ['key'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getScopeKey() {
  return ['scope'] as const
}

export function getPostKeyKey() {
  return ['key', '/key', 'POST'] as const
}

export function usePostKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.key.post>[0]; options?: Parameters<typeof client.key.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.key.post>[0]
        options?: Parameters<typeof client.key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.key.post>[0]
            options?: Parameters<typeof client.key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKeyKey() {
  return ['key', '/key', 'DELETE'] as const
}

export function useDeleteKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.key.delete>[0]
      options: Parameters<typeof client.key.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.key.delete>[0]
        options: Parameters<typeof client.key.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.key.delete>[0]
            options: Parameters<typeof client.key.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.key.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeyPKKey(params: Parameters<typeof client.key>[0]) {
  return ['key', '/key/{PK}', params] as const
}

export function useGetKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeyPKKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeyPKKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKeyPKKey() {
  return ['key', '/key/{PK}', 'PUT'] as const
}

export function usePutKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.key>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKeyPKKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.key>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.key>['put']>[0]
            options?: Parameters<ReturnType<typeof client.key>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.key(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKeyPKKey() {
  return ['key', '/key/{PK}', 'POST'] as const
}

export function usePostKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.key>['post']>[0]
        options?: Parameters<ReturnType<typeof client.key>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeyPKKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.key>['post']>[0]
        options?: Parameters<ReturnType<typeof client.key>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.key>['post']>[0]
            options?: Parameters<ReturnType<typeof client.key>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.key(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKeyPKKey() {
  return ['key', '/key/{PK}', 'DELETE'] as const
}

export function useDeleteKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
        options: Parameters<ReturnType<typeof client.key>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeyPKKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
        options: Parameters<ReturnType<typeof client.key>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
            options: Parameters<ReturnType<typeof client.key>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.key(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadKeyPKKey(params: Parameters<typeof client.key>[0]) {
  return ['key', '/key/{PK}', params] as const
}

export function useHeadKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.key>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadKeyPKKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.key(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.key>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadKeyPKKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.key(params).head(clientOptions)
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
      options: Parameters<typeof client.login.post>[1]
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
        options: Parameters<typeof client.login.post>[1]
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
            options: Parameters<typeof client.login.post>[1]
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

export function getPostScopeKey() {
  return ['scope', '/scope', 'POST'] as const
}

export function usePostScope<
  TError = Exclude<Awaited<ReturnType<typeof client.scope.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scope.post>[0]
      options?: Parameters<typeof client.scope.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scope.post>[0]
        options?: Parameters<typeof client.scope.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scope.post>[0]
            options?: Parameters<typeof client.scope.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scope.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScopeJobKey(params: Parameters<typeof client.scope>[0]) {
  return ['scope', '/scope/{job}', params] as const
}

export function useGetScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scope>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScopeJobKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scope(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scope>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScopeJobKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scope(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutScopeJobKey() {
  return ['scope', '/scope/{job}', 'PUT'] as const
}

export function usePutScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScopeJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scope(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScopeJobKey() {
  return ['scope', '/scope/{job}', 'POST'] as const
}

export function usePostScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScopeJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scope(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScopeJobKey() {
  return ['scope', '/scope/{job}', 'DELETE'] as const
}

export function useDeleteScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScopeJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scope(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadScopeJobKey(params: Parameters<typeof client.scope>[0]) {
  return ['scope', '/scope/{job}', params] as const
}

export function useHeadScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scope>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadScopeJobKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scope(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scope>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadScopeJobKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scope(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
