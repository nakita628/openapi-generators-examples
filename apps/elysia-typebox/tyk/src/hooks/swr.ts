import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHelloKey() {
  return ['hello'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getTykKey() {
  return ['tyk'] as const
}

export function getListenPathKey() {
  return ['{listen_path}'] as const
}

export function getGetHelloKey() {
  return ['hello', '/hello'] as const
}

export function useGetHello<
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hello.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetHelloKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHello<
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hello.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetHelloKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReadyKey() {
  return ['ready', '/ready'] as const
}

export function useGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykApisKey() {
  return ['tyk', '/tyk/apis'] as const
}

export function useGetTykApis<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykApisKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApis<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykApisKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykApisKey() {
  return ['tyk', '/tyk/apis', 'POST'] as const
}

export function usePostTykApis<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.apis.post>[0]
      options?: Parameters<typeof client.tyk.apis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykApisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.apis.post>[0]
        options?: Parameters<typeof client.tyk.apis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.apis.post>[0]
            options?: Parameters<typeof client.tyk.apis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykApisApiIDKey(params: Parameters<typeof client.tyk.apis>[0]) {
  return ['tyk', '/tyk/apis/{apiID}', params] as const
}

export function useGetTykApisApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykApisApiIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykApisApiIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykApisApiIDKey() {
  return ['tyk', '/tyk/apis/{apiID}', 'PUT'] as const
}

export function usePutTykApisApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykApisApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.apis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykApisApiIDKey() {
  return ['tyk', '/tyk/apis/{apiID}', 'DELETE'] as const
}

export function useDeleteTykApisApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykApisApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykApisApiIDVersionsKey(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/{apiID}/versions', params, keyArgs] as const
}

export function useGetTykApisApiIDVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisApiIDVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisApiIDVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisApiIDVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykApisOasKey(options?: Parameters<typeof client.tyk.apis.oas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas', keyArgs] as const
}

export function useGetTykApisOas<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.oas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisOas<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.oas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykApisOasKey() {
  return ['tyk', '/tyk/apis/oas', 'POST'] as const
}

export function usePostTykApisOas<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.apis.oas.post>[0]
      options?: Parameters<typeof client.tyk.apis.oas.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykApisOasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.apis.oas.post>[0]
        options?: Parameters<typeof client.tyk.apis.oas.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.apis.oas.post>[0]
            options?: Parameters<typeof client.tyk.apis.oas.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.oas.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykApisOasApiIDKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}', params, keyArgs] as const
}

export function useGetTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykApisOasApiIDKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'PUT'] as const
}

export function usePutTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykApisOasApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.oas(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykApisOasApiIDKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'DELETE'] as const
}

export function useDeleteTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykApisOasApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.oas(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTykApisOasApiIDKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'PATCH'] as const
}

export function usePatchTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTykApisOasApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.oas(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykApisOasApiIDExportKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/export', params, keyArgs] as const
}

export function useGetTykApisOasApiIDExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisOasApiIDExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykApisOasApiIDVersionsKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/versions', params, keyArgs] as const
}

export function useGetTykApisOasApiIDVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisOasApiIDVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasApiIDVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykApisOasExportKey(
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/export', keyArgs] as const
}

export function useGetTykApisOasExport<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykApisOasExport<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykApisOasExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.apis.oas.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykApisOasImportKey() {
  return ['tyk', '/tyk/apis/oas/import', 'POST'] as const
}

export function usePostTykApisOasImport<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.apis.oas.import.post>[0]
      options?: Parameters<typeof client.tyk.apis.oas.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykApisOasImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.apis.oas.import.post>[0]
        options?: Parameters<typeof client.tyk.apis.oas.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.apis.oas.import.post>[0]
            options?: Parameters<typeof client.tyk.apis.oas.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.apis.oas.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykMcpsKey() {
  return ['tyk', '/tyk/mcps'] as const
}

export function useGetTykMcps<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.mcps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykMcpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.mcps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykMcps<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.mcps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykMcpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.mcps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykMcpsKey() {
  return ['tyk', '/tyk/mcps', 'POST'] as const
}

export function usePostTykMcps<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.mcps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.mcps.post>[0]
      options?: Parameters<typeof client.tyk.mcps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykMcpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.mcps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.mcps.post>[0]
        options?: Parameters<typeof client.tyk.mcps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.mcps.post>[0]
            options?: Parameters<typeof client.tyk.mcps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.mcps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykMcpsApiIDKey(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/mcps/{apiID}', params, keyArgs] as const
}

export function useGetTykMcpsApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykMcpsApiIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.mcps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykMcpsApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykMcpsApiIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.mcps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykMcpsApiIDKey() {
  return ['tyk', '/tyk/mcps/{apiID}', 'PUT'] as const
}

export function usePutTykMcpsApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykMcpsApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.mcps(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykMcpsApiIDKey() {
  return ['tyk', '/tyk/mcps/{apiID}', 'DELETE'] as const
}

export function useDeleteTykMcpsApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykMcpsApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.mcps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykCacheApiIDKey() {
  return ['tyk', '/tyk/cache/{apiID}', 'DELETE'] as const
}

export function useDeleteTykCacheApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.cache>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykCacheApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.cache(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykCacheJwksApiIDKey() {
  return ['tyk', '/tyk/cache/jwks/{apiID}', 'DELETE'] as const
}

export function useDeleteTykCacheJwksApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.cache.jwks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykCacheJwksApiIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.cache.jwks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykCacheJwksKey() {
  return ['tyk', '/tyk/cache/jwks', 'DELETE'] as const
}

export function useDeleteTykCacheJwks<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.tyk.cache.jwks.delete>[0]
      options?: Parameters<typeof client.tyk.cache.jwks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykCacheJwksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.tyk.cache.jwks.delete>[0]
        options?: Parameters<typeof client.tyk.cache.jwks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.tyk.cache.jwks.delete>[0]
            options?: Parameters<typeof client.tyk.cache.jwks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.cache.jwks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykCertsKey(options?: Parameters<typeof client.tyk.certs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/certs', keyArgs] as const
}

export function useGetTykCerts<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.certs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykCertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykCerts<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.certs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykCertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykCertsKey() {
  return ['tyk', '/tyk/certs', 'POST'] as const
}

export function usePostTykCerts<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.certs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.certs.post>[0]
      options?: Parameters<typeof client.tyk.certs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykCertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.certs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.certs.post>[0]
        options?: Parameters<typeof client.tyk.certs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.certs.post>[0]
            options?: Parameters<typeof client.tyk.certs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.certs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykCertsCertIDKey(params: Parameters<typeof client.tyk.certs>[0]) {
  return ['tyk', '/tyk/certs/{certID}', params] as const
}

export function useGetTykCertsCertID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.certs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykCertsCertIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.certs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykCertsCertID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.certs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykCertsCertIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.certs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTykCertsCertIDKey() {
  return ['tyk', '/tyk/certs/{certID}', 'DELETE'] as const
}

export function useDeleteTykCertsCertID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.certs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykCertsCertIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.certs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykDebugKey() {
  return ['tyk', '/tyk/debug', 'POST'] as const
}

export function usePostTykDebug<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.debug.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.debug.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.debug.post>[0]
      options?: Parameters<typeof client.tyk.debug.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykDebugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.debug.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.debug.post>[0]
        options?: Parameters<typeof client.tyk.debug.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.debug.post>[0]
            options?: Parameters<typeof client.tyk.debug.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.debug.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykKeysKey() {
  return ['tyk', '/tyk/keys'] as const
}

export function useGetTykKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykKeysKey() {
  return ['tyk', '/tyk/keys', 'POST'] as const
}

export function usePostTykKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.keys.post>[0]
      options?: Parameters<typeof client.tyk.keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.keys.post>[0]
        options?: Parameters<typeof client.tyk.keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.keys.post>[0]
            options?: Parameters<typeof client.tyk.keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykKeysKeyIDKey(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/keys/{keyID}', params, keyArgs] as const
}

export function useGetTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykKeysKeyIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykKeysKeyIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykKeysKeyIDKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'PUT'] as const
}

export function usePutTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykKeysKeyIDKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'POST'] as const
}

export function usePostTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykKeysKeyIDKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'DELETE'] as const
}

export function useDeleteTykKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykKeysCreateKey() {
  return ['tyk', '/tyk/keys/create', 'POST'] as const
}

export function usePostTykKeysCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.keys.create.post>[0]
      options?: Parameters<typeof client.tyk.keys.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykKeysCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.keys.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.keys.create.post>[0]
        options?: Parameters<typeof client.tyk.keys.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.keys.create.post>[0]
            options?: Parameters<typeof client.tyk.keys.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykKeysPolicyKeyIDKey() {
  return ['tyk', '/tyk/keys/policy/{keyID}', 'POST'] as const
}

export function usePostTykKeysPolicyKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.keys.policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykKeysPolicyKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys.policy(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykKeysPreviewKey() {
  return ['tyk', '/tyk/keys/preview', 'POST'] as const
}

export function usePostTykKeysPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.keys.preview.post>[0]
      options?: Parameters<typeof client.tyk.keys.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykKeysPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.keys.preview.post>[0]
        options?: Parameters<typeof client.tyk.keys.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.keys.preview.post>[0]
            options?: Parameters<typeof client.tyk.keys.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.keys.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykOauthClientsApiIDKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}', params] as const
}

export function useGetTykOauthClientsApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOauthClientsApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykOauthClientsApiIDKeyNameKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', params, params2] as const
}

export function useGetTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKeyNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKeyNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykOauthClientsApiIDKeyNameKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', 'PUT'] as const
}

export function usePutTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykOauthClientsApiIDKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth
          .clients(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykOauthClientsApiIDKeyNameKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', 'DELETE'] as const
}

export function useDeleteTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykOauthClientsApiIDKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth
          .clients(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTykOauthClientsApiIDKeyNameRotateKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}/rotate', 'PUT'] as const
}

export function usePutTykOauthClientsApiIDKeyNameRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykOauthClientsApiIDKeyNameRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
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
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth
          .clients(params)(params2)
          .rotate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykOauthClientsApiIDKeyNameTokensKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}/tokens', params, params2, keyArgs] as const
}

export function useGetTykOauthClientsApiIDKeyNameTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKeyNameTokensKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth
          .clients(params)(params2)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOauthClientsApiIDKeyNameTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApiIDKeyNameTokensKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth
          .clients(params)(params2)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykOauthClientsApisAppIDKey(
  params: Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/oauth/clients/apis/{appID}', params, keyArgs] as const
}

export function useGetTykOauthClientsApisAppID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApisAppIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOauthClientsApisAppID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOauthClientsApisAppIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.oauth.clients.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykOauthClientsCreateKey() {
  return ['tyk', '/tyk/oauth/clients/create', 'POST'] as const
}

export function usePostTykOauthClientsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.oauth.clients.create.post>[0]
      options?: Parameters<typeof client.tyk.oauth.clients.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykOauthClientsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.oauth.clients.create.post>[0]
        options?: Parameters<typeof client.tyk.oauth.clients.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.oauth.clients.create.post>[0]
            options?: Parameters<typeof client.tyk.oauth.clients.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth.clients.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykOauthRefreshKeyNameKey() {
  return ['tyk', '/tyk/oauth/refresh/{keyName}', 'DELETE'] as const
}

export function useDeleteTykOauthRefreshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.refresh>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[0]
        options: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykOauthRefreshKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[0]
        options: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[0]
            options: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth.refresh(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykOauthRevokeKey() {
  return ['tyk', '/tyk/oauth/revoke', 'POST'] as const
}

export function usePostTykOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.oauth.revoke.post>[0]
      options?: Parameters<typeof client.tyk.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykOauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.oauth.revoke.post>[0]
        options?: Parameters<typeof client.tyk.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.oauth.revoke.post>[0]
            options?: Parameters<typeof client.tyk.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykOauthRevokeAllKey() {
  return ['tyk', '/tyk/oauth/revoke_all', 'POST'] as const
}

export function usePostTykOauthRevokeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.oauth.revoke_all.post>[0]
      options?: Parameters<typeof client.tyk.oauth.revoke_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykOauthRevokeAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.oauth.revoke_all.post>[0]
        options?: Parameters<typeof client.tyk.oauth.revoke_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.oauth.revoke_all.post>[0]
            options?: Parameters<typeof client.tyk.oauth.revoke_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth.revoke_all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykOauthTokensKey() {
  return ['tyk', '/tyk/oauth/tokens', 'DELETE'] as const
}

export function useDeleteTykOauthTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.tyk.oauth.tokens.delete>[0]
      options: Parameters<typeof client.tyk.oauth.tokens.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykOauthTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.tyk.oauth.tokens.delete>[0]
        options: Parameters<typeof client.tyk.oauth.tokens.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.tyk.oauth.tokens.delete>[0]
            options: Parameters<typeof client.tyk.oauth.tokens.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.oauth.tokens.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykOrgKeysKey(options?: Parameters<typeof client.tyk.org.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys', keyArgs] as const
}

export function useGetTykOrgKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.org.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.org.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOrgKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.org.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOrgKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.org.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.org.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOrgKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.org.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykOrgKeysKeyIDKey(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys/{keyID}', params, keyArgs] as const
}

export function useGetTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOrgKeysKeyIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.org.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykOrgKeysKeyIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.org.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykOrgKeysKeyIDKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'PUT'] as const
}

export function usePutTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykOrgKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.org.keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTykOrgKeysKeyIDKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'POST'] as const
}

export function usePostTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykOrgKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.org.keys(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykOrgKeysKeyIDKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'DELETE'] as const
}

export function useDeleteTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykOrgKeysKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.org.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykPoliciesKey() {
  return ['tyk', '/tyk/policies'] as const
}

export function useGetTykPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykPoliciesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykPoliciesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTykPoliciesKey() {
  return ['tyk', '/tyk/policies', 'POST'] as const
}

export function usePostTykPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.policies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tyk.policies.post>[0]
      options?: Parameters<typeof client.tyk.policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTykPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tyk.policies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tyk.policies.post>[0]
        options?: Parameters<typeof client.tyk.policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tyk.policies.post>[0]
            options?: Parameters<typeof client.tyk.policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykPoliciesPolIDKey(params: Parameters<typeof client.tyk.policies>[0]) {
  return ['tyk', '/tyk/policies/{polID}', params] as const
}

export function useGetTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykPoliciesPolIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykPoliciesPolIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTykPoliciesPolIDKey() {
  return ['tyk', '/tyk/policies/{polID}', 'PUT'] as const
}

export function usePutTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTykPoliciesPolIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tyk.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tyk.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.policies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTykPoliciesPolIDKey() {
  return ['tyk', '/tyk/policies/{polID}', 'DELETE'] as const
}

export function useDeleteTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTykPoliciesPolIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tyk.policies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykReloadKey(options?: Parameters<typeof client.tyk.reload.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/reload', keyArgs] as const
}

export function useGetTykReload<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.reload.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykReloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.reload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykReload<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.reload.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykReloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.reload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTykReloadGroupKey() {
  return ['tyk', '/tyk/reload/group'] as const
}

export function useGetTykReloadGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.reload.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykReloadGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.reload.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykReloadGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.reload.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTykReloadGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.reload.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListenPathTykBatchKey() {
  return ['{listen_path}', '/{listen_path}/tyk/batch', 'POST'] as const
}

export function usePostListenPathTykBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListenPathTykBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).tyk.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTykSchemaKey(options?: Parameters<typeof client.tyk.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/schema', keyArgs] as const
}

export function useGetTykSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykSchemaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTykSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tyk.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTykSchemaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tyk.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
