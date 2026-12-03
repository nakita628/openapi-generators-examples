import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBKey() {
  return ['b'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getGetBKey(options: Parameters<typeof client.b.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b', keyArgs] as const
}

export function useGetB<
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.b.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.b.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetB<
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.b.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBKey() {
  return ['b', '/b', 'POST'] as const
}

export function usePostB<
  TError = Exclude<Awaited<ReturnType<typeof client.b.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.b.post>[0]; options: Parameters<typeof client.b.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.b.post>[0]; options: Parameters<typeof client.b.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.b.post>[0]
            options: Parameters<typeof client.b.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.b.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}', params, keyArgs] as const
}

export function useGetBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketKey() {
  return ['b', '/b/{bucket}', 'PUT'] as const
}

export function usePutBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['put']>[0]
        options?: Parameters<ReturnType<typeof client.b>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['put']>[0]
        options?: Parameters<ReturnType<typeof client.b>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['put']>[0]
            options?: Parameters<ReturnType<typeof client.b>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBBucketKey() {
  return ['b', '/b/{bucket}', 'DELETE'] as const
}

export function useDeleteBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBBucketKey() {
  return ['b', '/b/{bucket}', 'PATCH'] as const
}

export function usePatchBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketAclKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl', params, keyArgs] as const
}

export function useGetBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketAclKey() {
  return ['b', '/b/{bucket}/acl', 'POST'] as const
}

export function usePostBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).acl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketAclEntityKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl/{entity}', params, params2, keyArgs] as const
}

export function useGetBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAclEntityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).acl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAclEntityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).acl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketAclEntityKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PUT'] as const
}

export function usePutBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).acl(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBBucketAclEntityKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'DELETE'] as const
}

export function useDeleteBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).acl(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBBucketAclEntityKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PATCH'] as const
}

export function usePatchBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).acl(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketAnywhereCachesKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/anywhereCaches', params, keyArgs] as const
}

export function useGetBBucketAnywhereCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAnywhereCachesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).anywhereCaches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketAnywhereCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAnywhereCachesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).anywhereCaches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketAnywhereCachesKey() {
  return ['b', '/b/{bucket}/anywhereCaches', 'POST'] as const
}

export function usePostBBucketAnywhereCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketAnywhereCachesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['anywhereCaches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['anywhereCaches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).anywhereCaches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketAnywhereCachesAnywhereCacheIdKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
) {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}', params, params2] as const
}

export function useGetBBucketAnywhereCachesAnywhereCacheId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAnywhereCachesAnywhereCacheIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).anywhereCaches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketAnywhereCachesAnywhereCacheId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketAnywhereCachesAnywhereCacheIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).anywhereCaches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBBucketAnywhereCachesAnywhereCacheIdKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}', 'PATCH'] as const
}

export function usePatchBBucketAnywhereCachesAnywhereCacheId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketAnywhereCachesAnywhereCacheIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .anywhereCaches(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdDisableKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/disable', 'POST'] as const
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketAnywhereCachesAnywhereCacheIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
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
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .anywhereCaches(params2)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdPauseKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/pause', 'POST'] as const
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketAnywhereCachesAnywhereCacheIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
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
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .anywhereCaches(params2)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketAnywhereCachesAnywhereCacheIdResumeKey() {
  return ['b', '/b/{bucket}/anywhereCaches/{anywhereCacheId}/resume', 'POST'] as const
}

export function usePostBBucketAnywhereCachesAnywhereCacheIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['anywhereCaches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketAnywhereCachesAnywhereCacheIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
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
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['anywhereCaches']>['resume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .anywhereCaches(params2)
          .resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketDefaultObjectAclKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl', params, keyArgs] as const
}

export function useGetBBucketDefaultObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketDefaultObjectAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).defaultObjectAcl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketDefaultObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketDefaultObjectAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).defaultObjectAcl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketDefaultObjectAclKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl', 'POST'] as const
}

export function usePostBBucketDefaultObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketDefaultObjectAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).defaultObjectAcl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketDefaultObjectAclEntityKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', params, params2, keyArgs] as const
}

export function useGetBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketDefaultObjectAclEntityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).defaultObjectAcl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketDefaultObjectAclEntityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).defaultObjectAcl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketDefaultObjectAclEntityKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PUT'] as const
}

export function usePutBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketDefaultObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .defaultObjectAcl(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBBucketDefaultObjectAclEntityKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'DELETE'] as const
}

export function useDeleteBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketDefaultObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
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
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .defaultObjectAcl(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBBucketDefaultObjectAclEntityKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PATCH'] as const
}

export function usePatchBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketDefaultObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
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
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .defaultObjectAcl(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketFoldersKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders', params, keyArgs] as const
}

export function useGetBBucketFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketFoldersKey() {
  return ['b', '/b/{bucket}/folders', 'POST'] as const
}

export function usePostBBucketFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['folders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['folders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['folders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['folders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['folders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['folders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketFoldersFolderKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/folders/{folder}', params, params2, keyArgs] as const
}

export function useGetBBucketFoldersFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketFoldersFolderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).folders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketFoldersFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketFoldersFolderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).folders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBBucketFoldersFolderKey() {
  return ['b', '/b/{bucket}/folders/{folder}', 'DELETE'] as const
}

export function useDeleteBBucketFoldersFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketFoldersFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .folders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderKey() {
  return [
    'b',
    '/b/{bucket}/folders/{sourceFolder}/renameTo/folders/{destinationFolder}',
    'POST',
  ] as const
}

export function usePostBBucketFoldersSourceFolderRenameToFoldersDestinationFolder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketFoldersSourceFolderRenameToFoldersDestinationFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
          >['post']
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
                ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['folders']>['renameTo']['folders']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .folders(params2)
          .renameTo.folders(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketIamKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam', params, keyArgs] as const
}

export function useGetBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketIamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketIamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketIamKey() {
  return ['b', '/b/{bucket}/iam', 'PUT'] as const
}

export function usePutBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
        options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketIamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
        options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
            options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).iam.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketIamTestPermissionsKey(
  params: Parameters<typeof client.b>[0],
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam/testPermissions', params, keyArgs] as const
}

export function useGetBBucketIamTestPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketIamTestPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketIamTestPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketIamTestPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketLockRetentionPolicyKey() {
  return ['b', '/b/{bucket}/lockRetentionPolicy', 'POST'] as const
}

export function usePostBBucketLockRetentionPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
        options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketLockRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
        options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
            options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .lockRetentionPolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketManagedFoldersKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders', params, keyArgs] as const
}

export function useGetBBucketManagedFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).managedFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketManagedFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['managedFolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).managedFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketManagedFoldersKey() {
  return ['b', '/b/{bucket}/managedFolders', 'POST'] as const
}

export function usePostBBucketManagedFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketManagedFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['managedFolders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['managedFolders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).managedFolders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketManagedFoldersManagedFolderKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}', params, params2, keyArgs] as const
}

export function useGetBBucketManagedFoldersManagedFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).managedFolders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketManagedFoldersManagedFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).managedFolders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBBucketManagedFoldersManagedFolderKey() {
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}', 'DELETE'] as const
}

export function useDeleteBBucketManagedFoldersManagedFolder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketManagedFoldersManagedFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketManagedFoldersManagedFolderIamKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}/iam', params, params2, keyArgs] as const
}

export function useGetBBucketManagedFoldersManagedFolderIam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderIamKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketManagedFoldersManagedFolderIam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderIamKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketManagedFoldersManagedFolderIamKey() {
  return ['b', '/b/{bucket}/managedFolders/{managedFolder}/iam', 'PUT'] as const
}

export function usePutBBucketManagedFoldersManagedFolderIam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketManagedFoldersManagedFolderIamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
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
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .iam.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketManagedFoldersManagedFolderIamTestPermissionsKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'b',
    '/b/{bucket}/managedFolders/{managedFolder}/iam/testPermissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBBucketManagedFoldersManagedFolderIamTestPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.b>['managedFolders']
            >['iam']['testPermissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderIamTestPermissionsKey(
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
            ReturnType<
              ReturnType<typeof client.b>['managedFolders']
            >['iam']['testPermissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketManagedFoldersManagedFolderIamTestPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['managedFolders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.b>['managedFolders']
            >['iam']['testPermissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['managedFolders']>['iam']['testPermissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketManagedFoldersManagedFolderIamTestPermissionsKey(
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
            ReturnType<
              ReturnType<typeof client.b>['managedFolders']
            >['iam']['testPermissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .managedFolders(params2)
          .iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBBucketNotificationConfigsKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs', params, keyArgs] as const
}

export function useGetBBucketNotificationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketNotificationConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).notificationConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketNotificationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketNotificationConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).notificationConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketNotificationConfigsKey() {
  return ['b', '/b/{bucket}/notificationConfigs', 'POST'] as const
}

export function usePostBBucketNotificationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketNotificationConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .notificationConfigs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketNotificationConfigsNotificationKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', params, params2, keyArgs] as const
}

export function useGetBBucketNotificationConfigsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketNotificationConfigsNotificationKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .notificationConfigs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketNotificationConfigsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketNotificationConfigsNotificationKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .notificationConfigs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBBucketNotificationConfigsNotificationKey() {
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', 'DELETE'] as const
}

export function useDeleteBBucketNotificationConfigsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketNotificationConfigsNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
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
              ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .notificationConfigs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o', params, keyArgs] as const
}

export function useGetBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketOKey() {
  return ['b', '/b/{bucket}/o', 'POST'] as const
}

export function usePostBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketOBulkRestoreKey() {
  return ['b', '/b/{bucket}/o/bulkRestore', 'POST'] as const
}

export function usePostBBucketOBulkRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOBulkRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['bulkRestore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['o']['bulkRestore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o.bulkRestore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBBucketOWatchKey() {
  return ['b', '/b/{bucket}/o/watch', 'POST'] as const
}

export function usePostBBucketOWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOObjectKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}', params, params2, keyArgs] as const
}

export function useGetBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketOObjectKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PUT'] as const
}

export function usePutBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketOObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBBucketOObjectKey() {
  return ['b', '/b/{bucket}/o/{object}', 'DELETE'] as const
}

export function useDeleteBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketOObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBBucketOObjectKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PATCH'] as const
}

export function usePatchBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketOObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOObjectAclKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl', params, params2, keyArgs] as const
}

export function useGetBBucketOObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectAclKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectAclKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketOObjectAclKey() {
  return ['b', '/b/{bucket}/o/{object}/acl', 'POST'] as const
}

export function usePostBBucketOObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOObjectAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o(params2).acl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOObjectAclEntityKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', params, params2, params3, keyArgs] as const
}

export function useGetBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectAclEntityKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).acl(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectAclEntityKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).acl(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketOObjectAclEntityKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PUT'] as const
}

export function usePutBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketOObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .acl(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBBucketOObjectAclEntityKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'DELETE'] as const
}

export function useDeleteBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBBucketOObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .acl(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBBucketOObjectAclEntityKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PATCH'] as const
}

export function usePatchBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBBucketOObjectAclEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .acl(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOObjectIamKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam', params, params2, keyArgs] as const
}

export function useGetBBucketOObjectIam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectIamKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOObjectIam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectIamKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).o(params2).iam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBBucketOObjectIamKey() {
  return ['b', '/b/{bucket}/o/{object}/iam', 'PUT'] as const
}

export function usePutBBucketOObjectIam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBBucketOObjectIamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.b(params).o(params2).iam.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOObjectIamTestPermissionsKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam/testPermissions', params, params2, keyArgs] as const
}

export function useGetBBucketOObjectIamTestPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectIamTestPermissionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOObjectIamTestPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOObjectIamTestPermissionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .iam.testPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketOObjectRestoreKey() {
  return ['b', '/b/{bucket}/o/{object}/restore', 'POST'] as const
}

export function usePostBBucketOObjectRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOObjectRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBBucketOperationsKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/operations', params, keyArgs] as const
}

export function useGetBBucketOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.b>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.b>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBBucketOperationsOperationIdKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
) {
  return ['b', '/b/{bucket}/operations/{operationId}', params, params2] as const
}

export function useGetBBucketOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOperationsOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).operations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBBucketOperationsOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBBucketOperationsOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.b(params).operations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBBucketOperationsOperationIdCancelKey() {
  return ['b', '/b/{bucket}/operations/{operationId}/cancel', 'POST'] as const
}

export function usePostBBucketOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBBucketOperationsOperationIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['operations']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .operations(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBDestinationBucketODestinationObjectComposeKey() {
  return ['b', '/b/{destinationBucket}/o/{destinationObject}/compose', 'POST'] as const
}

export function usePostBDestinationBucketODestinationObjectCompose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBDestinationBucketODestinationObjectComposeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .compose.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/copyTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function usePostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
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
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .copyTo.b(params3)
          .o(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/rewriteTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function usePostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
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
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .b(params)
          .o(params2)
          .rewriteTo.b(params3)
          .o(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsStopKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.stop.post>[0]
        options?: Parameters<typeof client.channels.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdHmacKeysKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/hmacKeys', params, keyArgs] as const
}

export function useGetProjectsProjectIdHmacKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdHmacKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).hmacKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdHmacKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdHmacKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).hmacKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdHmacKeysKey() {
  return ['projects', '/projects/{projectId}/hmacKeys', 'POST'] as const
}

export function usePostProjectsProjectIdHmacKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
        options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdHmacKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
        options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
            options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).hmacKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdHmacKeysAccessIdKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/hmacKeys/{accessId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdHmacKeysAccessIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).hmacKeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdHmacKeysAccessIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).hmacKeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdHmacKeysAccessIdKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'PUT'] as const
}

export function usePutProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdHmacKeysAccessIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .hmacKeys(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdHmacKeysAccessIdKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdHmacKeysAccessIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .hmacKeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdServiceAccountKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/serviceAccount', params, keyArgs] as const
}

export function useGetProjectsProjectIdServiceAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdServiceAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).serviceAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdServiceAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdServiceAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).serviceAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
